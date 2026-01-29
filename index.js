// დავალება N1
function calculateTotal(...numbers) {
    let total = 0;
    for (let number of numbers){
        total += number;
    }
    return total;
}
console.log(calculateTotal(10, 7, 5));



// დავალება N2
const students = [
    { name: "Demetre", grade: [9, 7, 10] },
    { name: "Nika", grade: [5, 6, 6] },
    { name: "Luka", grade: [7, 8, 7] }
]

for (let student of students){
    let firstGrade = student.grade[0];
    let name = student.name;
    console.log("სტუდენტ", name,"-ს პირველი ნიშანი არის", firstGrade);
}