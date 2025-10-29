import React from "react";
import { useState } from "react";

export const BookForm = ({addUser}) =>{
    const [form, setForm] = useState({
        firsName: "",
        secondName: "",
        email: "",
        phone: "",
    });

    const handleChange = (e) =>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!form.firstName || !form.secondName || !form.email || !form.phone){
            return alert("Please fill in all fields");
        }
        addUser(form);
        setForm({
            firstName: "",
            secondName: "",
            email: "",
            phone: ""
        });
    };

    return(
        <form onSubmit={handleSubmit} style={{
                    display: "flex",
                    gap: "10px", 
                    justifyContent: "center", 
                    marginBottom: "15px", 
            }}>
                
            <input type="text" name="firstName" 
            placeholder="First Name" value={form.firstName}
            onChange={handleChange}/>

            <input type="text" name="secondName" 
            placeholder="Second Name" value={form.secondName}
            onChange={handleChange}/>

            <input type="email" name="email" 
            placeholder="Email" value={form.email}
            onChange={handleChange}/>

            <input type="tel" name="phone" 
            placeholder="Phone" value={form.phone}
            onChange={handleChange}/>

            <button type="submit">Add</button>  
        </form>
    );
};