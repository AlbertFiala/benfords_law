export function serializeData(data: number[]) {
    var repeats: number[] = [
        0,0,0,0,0,0,0,0,0
    ]
    var total = 0
    for (let index = 0; index < data.length; index++) {
        const number = data[index];
        const startWith = Number(Math.abs(number).toExponential()[0]);
        repeats[startWith-1]++
        total++
    }
    return repeats.map((c) => c / total);
}
