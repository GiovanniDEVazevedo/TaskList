function adicionar() {
    let ul = document.querySelector('ul#lista')
    let item = document.querySelector('input#add')
    let additem = item.value
    let li = document.createElement(`li`)

    if(additem === ''){
        window.alert("[ERRO] Verifique se voce digitou a tarefa")
        return

    }
    
    let check = document.createElement('input')
    check.type = 'checkbox'
    
    let tex = document.createTextNode(' '+additem)
    
    
    li.appendChild(check)
    li.appendChild(tex) 
    ul.appendChild(li)

    item.value= ''


} 
