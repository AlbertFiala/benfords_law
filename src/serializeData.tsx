export function serializeData(data: number[]) {
    var repeats: number[] = [
        0,0,0,0,0,0,0,0,0
    ]
    for (let index = 0; index < data.length; index++) {
        const number = data[index];
        const startWith = Number(String(number)[0]);
        repeats[startWith-1]++
    }
    return repeats
}
