/** Usage: GITHUB_TOKEN=… node src/main.mjs <user> [folder]   (MASCOT and LANGUAGE_CODE are optional) */
import { mkdir, writeFile } from 'node:fs/promises';
import { draw, themes } from './city.mjs';

const [user, out = 'dist'] = process.argv.slice(2);
const query = `query($user:String!){user(login:$user){contributionsCollection{contributionCalendar{
	totalContributions weeks{contributionDays{contributionCount}}}}}}`;

async function load() {
	if (!user) throw new Error('Missing GitHub user name');
	if (!process.env.GITHUB_TOKEN) throw new Error('Missing GITHUB_TOKEN');
	const response = await fetch('https://api.github.com/graphql', {
		method: 'POST',
		headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'user-agent': 'rooftop-run' },
		body: JSON.stringify({ query, variables: { user } }),
	});
	const body = await response.json();
	if (!response.ok || body.errors) {
		throw new Error(body.errors?.map((e) => e.message).join('; ') ?? body.message ?? `GitHub answered ${response.status}`);
	}
	return body.data.user.contributionsCollection.contributionCalendar;
}

try {
	const calendar = await load();
	const weeks = calendar.weeks.map((w) => w.contributionDays.map((d) => d.contributionCount));
	const options = { mascot: process.env.MASCOT || undefined, language: process.env.LANGUAGE_CODE || undefined };
	await mkdir(out, { recursive: true });
	for (const name of Object.keys(themes)) {
		await writeFile(`${out}/city-${name}.svg`, draw(name, weeks, calendar.totalContributions, options));
	}
	console.log(`Drew ${calendar.totalContributions} contributions for ${user} in ${out}/`);
} catch (error) {
	console.error(`rooftop-run: ${error.message}`);
	process.exitCode = 1;
}
