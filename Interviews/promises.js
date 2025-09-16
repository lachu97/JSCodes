const p0 = Promise.resolve(42);
const p1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(21);
    }, 100);
});

const p2 = new Promise((resolve) => {
    setTimeout(() => {
        resolve(42);
    }, 100);
});
const p3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('Err!');
    }, 400);
});
const success = [p0,p1,p2]
const error = [p3]
const all = [p0,p2,p3]
function promiseAll(iterable) {
    return new Promise((resolve, reject) => {
        let arr = Array.from(iterable);
        let result = []
        let count = 0;
        if(arr.length === 0) return resolve([]);
        arr.forEach((item, i) => {
            Promise.resolve(item)
                .then(val => {
                    result[i] = val;
                    count++;
                    if(count === arr.length) {
                        return resolve(result);
                    }
                })
                .catch(reject => reject(reject));
        })
    })
}
// let output = await promiseAll([Promise.resolve(2),Promise.resolve(5), Promise.resolve(9)]);
// console.log(output)
function promiseAny(iterable) {
    return new Promise((resolve, reject) => {
        let arr = Array.from(iterable);
        let result = []
        let count = 0;
        if(arr.length === 0) return reject(new AggregateError([]));
        arr.forEach((item, i) => {
            Promise.resolve(item)
                .then(resolve)
            .catch(reject => {
                result[i] = reject;
                count++;
                if(count === arr.length) {
                    return reject(new AggregateError("Some error",result));
                }
            });
        })
    })
}
function PromiseRace(iterable) {
    return new Promise((resolve, reject) => {
        let arr = Array.from(iterable);
        for(let item of arr) {
            Promise.resolve(item).then(resolve);
        }
    })
}

async function test() {
    try {
        let output = await PromiseRace([Promise.reject(2), Promise.resolve(5), Promise.resolve(9)]);
        console.log(output)
    } catch (e) {

    }
}
// PromiseRace([
//     new Promise(res => setTimeout(() => res("A"), 300)),
//     new Promise(res => setTimeout(() => res("B"), 100))
// ]).then(console.log).catch(console.error);

function promiseAllSettled(iterable) {
    let arr = Array.from(iterable);
    let map = arr.map((item, i) => {
        return Promise.resolve(item)
        .then(resolve => {
            return {
                status: 'resolved',
                resolve,
            }
        })
        .catch(reject => {
            return {
                status: 'rejected',
                reject
            }
        })
    })
    return Promise.all(map);
}
promiseAllSettled([
    new Promise(res => setTimeout(() => res("A"), 300)),
    new Promise(res => setTimeout(() => res("B"), 100))
]).then(console.log).catch(console.error);
