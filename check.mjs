// Looks each firm of firms.json up in the licence registers and warning lists of its topic;
// exits 1 when it is missing from the register you rely on, or when a warning list names it.
import fs from 'node:fs';

const API = 'https://changedon.com/api/v1/check_entity_status';

async function statusOf({ identifier, name, topic }) {
	const response = await fetch(`${API}?${new URLSearchParams({ value: identifier ?? name, topic })}`);
	const { result, error } = await response.json();
	if (!response.ok || error) throw new Error(`${name}: ${error ?? `HTTP ${response.status}`}`);
	return result;
}

function fail(message) {
	console.error(`::error file=firms.json::${message}`);
	process.exitCode = 1;
}

for (const firm of JSON.parse(fs.readFileSync(new URL('firms.json', import.meta.url), 'utf8'))) {
	const { listed_in, ended_in, warned_in, answers } = await statusOf(firm);
	const { last_change: last, observed } = answers.find((answer) => answer.source === firm.register) ?? {};
	const change = last ? `Row ${last.change} on ${last.date}: ${last.url}` : observed?.statement;
	const page = `https://changedon.com/${firm.register}/`;
	if (listed_in.includes(firm.register)) console.log(`ok: ${firm.name} is listed in ${firm.register} (${page})`);
	else if (ended_in.includes(firm.register)) fail(`the licence of ${firm.name} has ended in ${firm.register} (${page})`);
	else fail(`${firm.name} is not listed in ${firm.register} (${page})`);
	for (const list of warned_in) fail(`${firm.name} is named by the warning list ${list} (https://changedon.com/${list}/)`);
	if (change) console.log(`    ${change}`);
	console.log(`    listed in: ${listed_in.join(', ') || 'no register'}`);
}
