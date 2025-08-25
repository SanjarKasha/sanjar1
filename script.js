const wrapper = document.querySelector(".wrapper")

let ism = prompt('Ismingizni kiriting')
console.log(ism)

const name = wrapper.innerHTML = `
    ${ism}
`
