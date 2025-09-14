// let isVerified=true;
// console.log(isVerified===true ? 'true':'false')

function getTime(time) {
    let remaining = time;

    const year = parseInt(remaining / (365 * 24 * 3600));
    remaining = remaining % (365 * 24 * 3600);

    const month = parseInt(remaining / (30 * 24 * 3600));
    remaining = remaining % (30 * 24 * 3600);

    const day = parseInt(remaining / (24 * 3600));
    remaining = remaining % (24 * 3600);

    const hour = parseInt(remaining / 3600);
    remaining = remaining % 3600;

    const minute = parseInt(remaining / 60);
    const second = remaining % 60;

    return `${year} year ${month} month ${day} day ${hour} hour ${minute} minute ${second} second ago`;
}

console.log(getTime(23422345));
