//--------------------------------------Comparison Real Dom Vs Virtual Dom Code-------------------------------------
// Real DOM (container1):(Theory Explain)

// innerHTML se poora content replace.
// input har second naya ban raha hai.
// user ka text delete ho jaata hai.

// Virtual DOM (container2):(Theory Explain)

// React sirf <p> ko update karta hai
// input element same rehta hai
// user ka text delete nahi hota

// ------------------------React base par code hai-----------------------------------------
       const root = ReactDOM.createRoot(
        document.getElementById("container2")
    );
    //-------------------------------Dom based(Javascript)--------------------------------------------------------

        function setTimer(){
            const element = `
         <div>
            <h1>javascript</h1>
            <input type="text"/>
            <p>${new Date().toLocaleTimeString()}</p>
            </div>
            `;
            document.getElementById("container1").innerHTML = element;
//-------------------virtual Dom (React)-----------------------------------------------------------
          const element2 = React.createElement(
                'div',
                null,
                React.createElement('h1', null, "react"),
                React.createElement('input', { type: "text" }),
                React.createElement('p', null, new Date().toLocaleTimeString())
            );

            root.render(element2);
//----------------------------------------------------------------------------------------
    }
        setInterval(setTimer,1000)