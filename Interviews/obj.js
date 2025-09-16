const obj = {
    a:4,
    b:5,
    sum() {
        return this.a + this.b;
    },
    sum2:  () => {
        return this.a + this.b;
    }
}
const res = obj.sum.bind(obj)
const res2 = obj.sum2()
console.log(res2)
