var choice = prompt("Welcome to Perimeter Calculator. \n Please Enter your Choice. \n1.Perimeter of Rectangle. \n2.Perimeter of Triangle. \n3.Perimeter of Circle. \n4.Perimeter of Parallelogram");

if (choice == '1') {
    var l = prompt('Enter the Length')
    var b = prompt('Enter the breadth')
    var result = 2 * (Number(l) + Number(b))
    alert('The Perimeter is ' + result)
}
if (choice == '2') {
    var a = prompt('Enter the first side')
    var b = prompt('Enter the second side')
    var c = prompt('Enter the third side')
    var result = Number(a) + Number(b) + Number(c)
    alert('The Perimeter is ' + result)
}

if (choice == '3') {
    var r = prompt('Enter the radius')
    var result = 2 * Math.PI * Number(r)
    alert('The Perimeter is ' + result)
}

if (choice == '4') {
    var h = prompt('Enter the height')
    var cb = prompt('Enter the corresponding base')
    var result = 2 * (Number(h) + Number(cb))
    alert('The Perimeter is ' + result)
}