//Wrapper
let contactsWrapper = document.querySelector('#contactsWrapper');

//Bottoni
let showContactsBtn = document.querySelector('#showContactsBtn');
let addContactsBtn = document.querySelector('#addContactsBtn');
let removeContactsBtn = document.querySelector('#removeContactsBtn');

//Inputs
let nameInput = document.querySelector('#nameInput');
let numberInput = document.querySelector('#numberInput');
let inputGroups = document.querySelectorAll('.addContacts .input-group');

//Variabile d'appoggio
let check = false;

const rubrica = {
    lista_contatti: [
        {name: 'Filippo', number: 123456},
        {name: 'Francesco', number: 234567},
        {name: 'Giuseppe', number: 345678},
        {name: 'Mattia', number: 456789},
        {name: 'Matteo', number: 567890},
    ],
    
    showContacts : function () {
        contactsWrapper.innerHTML = ``;
        
        this.lista_contatti.forEach( (contatto)=> {
            let div = document.createElement('div');
            div.classList.add('card-custom');
            
            div.innerHTML = `
            <p>${contatto.name}</p>
            <p>${contatto.number}</p>
            <i class="fa-solid fa-pen pen"></i>
            <i class="fa-solid fa-trash-can icon"></i>
            `;
            


            contactsWrapper.appendChild(div);
            
        });
        
        let icons = document.querySelectorAll('.icon');
        icons.forEach((icona, i)=>{
            icona.addEventListener('click', ()=>{
                this.lista_contatti.splice(i, 1);
                this.showContacts();
            })
        });
        
        let pens = document.querySelectorAll('.pen');

pens.forEach((pen, i) => {
    pen.addEventListener('click', () => {
        let card = pen.closest('.card-custom');
        let contatto = rubrica.lista_contatti[i];

        card.innerHTML = `
            <input type="text" class="form-control mb-2 edit-name" value="${contatto.name}">
            <input type="number" class="form-control mb-2 edit-number" value="${contatto.number}">
            <button class="btn btn-sm btn-primary save-edit">Salva</button>
            <button class="btn btn-sm btn-secondary ms-2 cancel-edit">Annulla</button>
        `;

        let nameInput   = card.querySelector('.edit-name');
        let numberInput = card.querySelector('.edit-number');
        let saveBtn     = card.querySelector('.save-edit');
        let cancelBtn   = card.querySelector('.cancel-edit');

        nameInput.focus();


        let salva = () => {
            let newName   = nameInput.value.trim();
            let newNumber = numberInput.value.trim();

            if (!newName || !newNumber) {
                alert('Devi inserire SIA nome SIA numero!');
                return;
            }

            rubrica.lista_contatti[i] = {
                name: newName,
                number: newNumber
            };

            rubrica.showContacts();
        };

        saveBtn.addEventListener('click', salva);

    });
});
    },
    
    addContact : function (newName, newNumber) {
        if(newName && newNumber) {
            this.lista_contatti.push( {name : newName, number: newNumber} );
            this.showContacts();
            if(check == false){
                check = true;
                showContactsBtn.innerHTML = 'Nascondi Contatti';
            }
        } else {
            alert('Devi inserire SIA nome SIA numero!');
        }
    },
    
    removeContact : function (removedName){
        let names = this.lista_contatti.map((contatto)=> contatto.name);
        let index = names.indexOf(removedName);
        if(index >= 0){
            this.lista_contatti.splice(index, 1);
            this.showContacts();
            if(check == false){
                check = true;
                showContactsBtn.innerHTML = 'Nascondi Contatti';
            }
            
        }
    }
    
};




showContactsBtn.addEventListener('click', ()=>{
    if(check == false){
        rubrica.showContacts();
        check = true;
        showContactsBtn.innerHTML = 'Nascondi Contatti';
    }else {
        contactsWrapper.innerHTML = '';
        check = false;
        showContactsBtn.innerHTML = 'Mostra Contatti';
    }
})

addContactsBtn.addEventListener('click', () => {
    // Se i campi sono nascosti (hanno d-none), li mostro
    if (inputGroups[0].classList.contains('d-none')) {
        inputGroups.forEach(group => group.classList.remove('d-none'));
        nameInput();
        return; // esco, NON aggiungo ancora il contatto
    }
    
    // Se i campi sono già visibili, allora provo ad aggiungere il contatto
    rubrica.addContact(nameInput.value.trim(), numberInput.value.trim());
    rubrica.showContacts();
    inputGroups.forEach(group => group.classList.remove('d-none'));
    
    
    // se l'inserimento è andato bene, pulisco i campi
    nameInput.value = '';
    numberInput.value = '';
    
    inputGroups.forEach(group => group.classList.add('d-none'));
    
    
});

removeContactsBtn.addEventListener('click', ()=>{
    if (inputGroups[0].classList.contains('d-none')) {
        inputGroups.forEach(group => group.classList.remove('d-none'));
        nameInput();
        rubrica.removeContact(nameInput.value.trim(), numberInput.value.trim());
        
        return; // esco, NON aggiungo ancora il contatto
    }
});