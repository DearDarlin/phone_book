import React, { useState } from "react";
import { SearchBar } from "./SearchBar";
import { BookForm } from "./BookForm";
import { FacilityPhoneBook } from "./FacilityPhoneBook";

export const PhoneBook = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    const addUser = (user) => {
        setUsers([...users, user]);
    };

    const deleteUser = (id) => {
        setUsers(users.filter((user, index) => index !== id));
    };

    const editUser = (id, updateUser) =>{
        const newUsers = [...users];
        newUsers[id] = updateUser;
        setUsers(newUsers);
    }

    const filteredUsers = users.filter(user => 
        user.secondName.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <div>
            <div style={{ margin: "40px auto", width: "80%", textAlign: "center" }}>
                <h1>Phone Book</h1>
                <BookForm addUser={addUser}/>
                <SearchBar search={search} setSearch={setSearch} />
            </div>
            <FacilityPhoneBook users={filteredUsers} deleteUser={deleteUser} editUser={editUser}/>
        </div>
        
    )
}