#!/usr/bin/env node
const { Command } = require("commander");
const axios = require('axios');
const program = new Command();
program
    .command("greet <name>")
    .action((name) => (console.log(`hello ${name}`)));
program
    .command("add <n1> <n2>")
    .description("add two number")
    .action((n1, n2) => (console.log(Number(n1) + Number(n2))));
program
    .command("multiply <n1> <n2>")
    .description("multiply two number")
    .action((n1, n2) => (console.log(Number(n1) * Number(n2))));
program
    .command("divide <n1> <n2>")
    .action((n1, n2) => {
    if (Number(n2) == 0) {
        console.log("Can't divide by zero");
    }
    else
        (console.log(Number(n1) / Number(n2)));
});
program
    .command("joke")
    .action(async () => {
    try {
        const joke = await axios.get('https://official-joke-api.appspot.com/random_joke');
        console.log(joke.data.setup);
        console.log(joke.data.punchline);
    }
    catch (err) {
        console.log(err);
    }
});
program
    .command("weather <city> <date>")
    .action(async (city, date) => {
    try {
        const res = await axios.get(`https://wttr.in/${city}?format=j1`);
        const obj = res.data.weather;
        console.log(res.data.weather);
    }
    catch (err) {
        console.log(err);
    }
});
program
    .command("country <name>")
    .description("get country information")
    .action(async (name) => {
    var _a;
    try {
        const res = await axios.get(`https://restcountries.com/v3.1/name/${name}`);
        const country = res.data[0];
        console.log("Name:", country.name.common);
        console.log("Capital:", (_a = country.capital) === null || _a === void 0 ? void 0 : _a[0]);
        console.log("Region:", country.region);
        console.log("Population:", country.population);
        const currencyObj = Object.values(country.currencies)[0];
        console.log("Currency:", currencyObj.name);
        console.log("Language:", Object.values(country.languages).join(", "));
    }
    catch (err) {
        console.log("Country not found");
    }
});
program
    .command("pokemon <name>")
    .description("get pokemon information")
    .action(async (name) => {
    try {
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
        console.log("Name:", res.data.name);
        console.log("Height:", res.data.height);
        console.log("Weight:", res.data.weight);
        console.log("Base Experience:", res.data.base_experience);
        const abilities = res.data.abilities.map((a) => a.ability.name);
        console.log("Abilities:", abilities.join(", "));
    }
    catch (err) {
        console.log("Pokemon not found");
    }
});
program
    .command("quote")
    .description("get a random motivational quote")
    .action(async () => {
    try {
        const res = await axios.get("https://zenquotes.io/api/random");
        const quote = res.data[0];
        console.log(`"${quote.q}"`);
        console.log(`- ${quote.a}`);
    }
    catch (err) {
        console.log("Failed to fetch quote");
    }
});
program
    .command("minus <n1> <n2>")
    .description("subtract second number from first number")
    .action((n1, n2) => {
    console.log(Number(n1) - Number(n2));
});
program.parse();
