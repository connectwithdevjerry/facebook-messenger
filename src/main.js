// import puppeteer from "puppeteer";
// import {Actor} from "apify";

const { Actor } = require('apify');
const { main } = require('./messenger');
const { launchPuppeteer } = require('crawlee');

const init = async () => {
    await Actor.init();

    const input = await Actor.getInput();

    // const input = {
    //     startUrls: [
    //         {
    //             id: 'profile-001',
    //             url: 'https://www.facebook.com/profile.php?id=61579868462387',
    //         },
    //     ],
    //     message: 'Hi there, welcome to my facebook group',
    // };

    console.log('Input: ', input);

    const profile = input?.startUrls?.[0];
    const message = input?.message || 'Hi there, welcome to my facebook group';

    console.log('Profile: ', profile);
    console.log('Message: ', message);

    await main(profile, message);
    // await main(
    //     'https://www.facebook.com/tawantiger2510',
    //     'Hi Nice meeting you'
    // );
};
init();
