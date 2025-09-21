 const searchBox =document.getElementById('searchbox')
            const button =   document.getElementById('btn')
            const result = document.querySelector('ul')

          

            button.addEventListener('click',function(){ 
                result.innerHTML = '';
                     const li = document.createElement('li')

                const word = searchBox.value
            const api = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
                fetch(api)
                .then(function(file){
                    return file.json()
                })
                .then(function(data){
                    console.log(data[0].meanings[0])
                    const definition = data[0].meanings[0].definitions[0].definition
                    const partOfSpeech = data[0].meanings[0].partOfSpeech
                   const synonyms = data[0].meanings[0].definitions[0].synonyms ||[]
                   

                   //  appendChild() can only take Node objects (like <li>, <span>, <p>, text nodes, etc).
                    //Use appendChild() if you’re specifically working with nodes (elements, text nodes).
                    //Use .textContent if you only want to set/replace text inside an element.
                    //Use .append() if you want flexibility (strings + nodes).


                   
                   li.append(partOfSpeech)
                   //result.appendChild(li)
                   li.append(synonyms)
                   
                
                  // result.appendChild(li)
                   li.append(definition)
                    result.appendChild(li)
                }).catch(function(error){
                    result.textContent = 'Fetch error';
                })
            })
                
        