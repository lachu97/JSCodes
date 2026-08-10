const deepEqual = (ObjA, ObjB) => {
    if(ObjA === null || ObjB === null) return false;
    if(typeof ObjA !== "object" && typeof ObjB !== "object") {
        if(ObjA !== ObjB) return false;
    }
    if(typeof ObjA === "object" && typeof ObjB === "object") {
        const keysA = Object.keys(ObjA);
        const keysB = Object.keys(ObjB);
        if(keysA.length !== keysB.length) return false;
        for(let i=0; i<keysB.length; i++) {
            let key = keysB[i];
            if(!Object.prototype.hasOwnProperty.call(ObjA, key)) {
                return false
            }
            if(!deepEqual(ObjA[key],ObjB[key])) return false
        }
    }
    return true
}
// ===============================
// PRIMITIVES
// ===============================

console.log("Same numbers", deepEqual(10, 10));
// true

console.log("Different numbers", deepEqual(10, 20));
// false

console.log("Same strings", deepEqual("hello", "hello"));
// true

console.log("Different strings", deepEqual("hello", "world"));
// false

console.log("Same booleans", deepEqual(true, true));
// true

console.log("Different booleans", deepEqual(true, false));
// false

console.log("Number vs string", deepEqual(10, "10"));
// false

console.log("Number vs boolean", deepEqual(1, true));
// false


// ===============================
// NULL / UNDEFINED
// ===============================

console.log("Both null", deepEqual(null, null));
// Your current implementation returns false

console.log("Null vs undefined", deepEqual(null, undefined));
// false

console.log("Undefined values", deepEqual(undefined, undefined));
// true


// ===============================
// ARRAYS
// ===============================

console.log("Empty arrays", deepEqual([], []));
// true

console.log("Same arrays", deepEqual([1, 2, 3], [1, 2, 3]));
// true

console.log("Different arrays", deepEqual([1, 2, 3], [1, 2, 4]));
// false

console.log("Different array length", deepEqual([1, 2], [1, 2, 3]));
// false

console.log("Different array order", deepEqual([1, 2, 3], [3, 2, 1]));
// false

console.log("Array vs object", deepEqual([1, 2], { 0: 1, 1: 2 }));
// Your current implementation may return true — important edge case


// ===============================
// SIMPLE OBJECTS
// ===============================

console.log("Empty objects", deepEqual({}, {}));
// true

console.log("Same objects", deepEqual(
    { a: 1, b: 2 },
    { a: 1, b: 2 }
));
// true

console.log("Different object values", deepEqual(
    { a: 1, b: 2 },
    { a: 1, b: 3 }
));
// false

console.log("Different object keys", deepEqual(
    { a: 1 },
    { b: 1 }
));
// false

console.log("Different object length", deepEqual(
    { a: 1 },
    { a: 1, b: 2 }
));
// false


// ===============================
// OBJECT PROPERTY ORDER
// ===============================

console.log("Different key order", deepEqual(
    { a: 1, b: 2, c: 3 },
    { c: 3, a: 1, b: 2 }
));
// true


// ===============================
// NESTED OBJECTS
// ===============================

console.log("Nested objects", deepEqual(
    { a: { b: 1 } },
    { a: { b: 1 } }
));
// true

console.log("Different nested value", deepEqual(
    { a: { b: 1 } },
    { a: { b: 2 } }
));
// false

console.log("Deeply nested objects", deepEqual(
    { a: { b: { c: { d: 10 } } } },
    { a: { b: { c: { d: 10 } } } }
));
// true

console.log("Deeply nested difference", deepEqual(
    { a: { b: { c: { d: 10 } } } },
    { a: { b: { c: { d: 20 } } } }
));
// false


// ===============================
// ARRAYS WITH OBJECTS
// ===============================

console.log("Array of objects", deepEqual(
    [{ id: 1 }, { id: 2 }],
    [{ id: 1 }, { id: 2 }]
));
// true

console.log("Different object inside array", deepEqual(
    [{ id: 1 }, { id: 2 }],
    [{ id: 1 }, { id: 3 }]
));
// false

console.log("Array object order", deepEqual(
    [{ id: 1 }, { id: 2 }],
    [{ id: 2 }, { id: 1 }]
));
// false


// ===============================
// MIXED NESTED STRUCTURES
// ===============================

console.log("Mixed nested objects", deepEqual(
    {
        name: "Laks",
        age: 30,
        skills: ["JS", "React Native"],
        address: {
            city: "Chennai",
            pin: 600001
        }
    },
    {
        name: "Laks",
        age: 30,
        skills: ["JS", "React Native"],
        address: {
            city: "Chennai",
            pin: 600001
        }
    }
));
// true


console.log("Mixed nested difference", deepEqual(
    {
        name: "Laks",
        age: 30,
        skills: ["JS", "React Native"],
        address: {
            city: "Chennai",
            pin: 600001
        }
    },
    {
        name: "Laks",
        age: 30,
        skills: ["JS", "React Native"],
        address: {
            city: "Mumbai",
            pin: 600001
        }
    }
));
// false


// ===============================
// YOUR MAIN TEST
// ===============================

console.log("Two Objs", deepEqual(
    {
        a: [1, { b: 2, c: [3, 4] }],
        d: { e: "hello" }
    },
    {
        d: { e: "hello" },
        a: [1, { c: [3, 4], b: 2 }]
    }
));
// true


// ===============================
// UNDEFINED PROPERTY
// ===============================

console.log("Undefined property vs missing", deepEqual(
    { a: undefined },
    {}
));
// false


// ===============================
// SAME REFERENCE
// ===============================

const obj = {
    a: 1,
    b: {
        c: 2
    }
};

console.log("Same reference", deepEqual(obj, obj));
// true


// ===============================
// DIFFERENT REFERENCES SAME CONTENT
// ===============================

console.log("Different references", deepEqual(
    { a: 1, b: 2 },
    { a: 1, b: 2 }
));
// true


// ===============================
// NULL VALUES INSIDE OBJECTS
// ===============================

console.log("Null properties", deepEqual(
    { a: null },
    { a: null }
));
// Your current implementation returns false

console.log("Null vs undefined property", deepEqual(
    { a: null },
    { a: undefined }
));
// false


// ===============================
// EMPTY NESTED STRUCTURES
// ===============================

console.log("Empty nested objects", deepEqual(
    { a: {} },
    { a: {} }
));
// true

console.log("Empty nested arrays", deepEqual(
    { a: [] },
    { a: [] }
));
// true


// ===============================
// COMPLEX TEST
// ===============================

console.log("Complex objects", deepEqual(
    {
        user: {
            id: 101,
            name: "Laks",
            roles: ["admin", "developer"],
            profile: {
                age: 30,
                location: {
                    city: "Chennai",
                    country: "India"
                }
            }
        },
        active: true,
        projects: [
            {
                name: "VectorDB",
                tags: ["AI", "RAG"]
            },
            {
                name: "React Native",
                tags: ["Mobile", "JS"]
            }
        ]
    },
    {
        projects: [
            {
                name: "VectorDB",
                tags: ["AI", "RAG"]
            },
            {
                name: "React Native",
                tags: ["Mobile", "JS"]
            }
        ],
        active: true,
        user: {
            profile: {
                location: {
                    country: "India",
                    city: "Chennai"
                },
                age: 30
            },
            roles: ["admin", "developer"],
            name: "Laks",
            id: 101
        }
    }
));
// true
