import React, { useEffect, useState } from 'react'

function Dashboard() {
    const [users, setUsers] = useState([])
    const [filteredUsers, setFilteredUsers] = useState(users)

    useEffect(() => {
        loadtable()
    }, [])

    function loadtable() {
        let data = JSON.parse(localStorage.getItem("users")) || []
        setUsers(data)
        setFilteredUsers(data)
    }

    // useEffect(() => {
    //     let stored = JSON.parse(localStorage.getItem("users"))
    //     if (stored) {
    //         setUsers(stored)
    //         setFilteredUsers(stored)
    //     } else {
    //         fetch("https://dummyjson.com/users").then((response) => response.json()).then((data) => {
    //             setUsers(data.users)
    //             setFilteredUsers(data.users)
    //             localStorage.setItem("users", JSON.stringify(data.users))
    //         })
    //     }
    // }, [])

    //edit user
    const [editForm, setEditForm] = useState({
        id: "",
        customer: "",
        product: "",
        price: "",
        date: ""
    })

    function editUser(user) {
        setEditForm({
            id: user.id,
            customer: user.customer,
            product: user.product,
            price: user.price,
            date: user.date
        })
    }
    //update user
    function updateUser() {
        let updated = users.map(user => Number(user.id) === Number(editForm.id) ? editForm : user)
        localStorage.setItem("users", JSON.stringify(updated))
        setUsers(updated)
        setFilteredUsers(updated)

    }

    //delete user
    function deleteuser(id) {
        let deletes = window.confirm("Are you want to delete the user");
        if (deletes) {
            let updated = users.filter(user => user.id !== id);
            localStorage.setItem(
                "users",
                JSON.stringify(updated)
            );
            setUsers(updated);
            setFilteredUsers(updated);
            if (
                currentPage > 1 && updated.length <= (currentPage - 1) * recordPerPage
            ) {
                setCurrentPage(currentPage - 1);
            }
        }
    }

    //advanced search
    const [filters, setFilters] = useState({
        id: "",
        customer: "",
        product: "",
        price: "",
        date: ""
    })

    function advancedsearch() {
        let result = [...users]
        if (filters.customer !== "") {
            result = [...result.filter(user => String(user.customer).toLowerCase().trim().includes(filters.customer.toLowerCase().trim()))]
        }

        if (filters.product !== "") {
            result = [...result.filter(user => user.product === filters.product)]
        }

        if (filters.price !== "") {
            result = [...result.filter(user => Number(user.price) === Number(filters.price))]
        }

        if (filters.date !== "") {
            result = [...result.filter(user => user.date === filters.date)]
        }
        setFilteredUsers(result)
        setCurrentPage(1);
    }



    function reset() {
        setFilters({
            customer: "",
            product: "",
            price: "",
            date: ""
        })

        setFilteredUsers(users)
        setCurrentPage(1);
    }

    //search user
    const [search, setSearch] = useState("");
    function searchUser(e) {
        const value = e.target.value.toLowerCase().trim();
        setSearch(e.target.value);

        if (value === "") {
            setFilteredUsers(users);
            setCurrentPage(1);
            return;
        }

        const result = users.filter(user =>
            String(user.customer)
                .toLowerCase()
                .includes(value)
        );

        setFilteredUsers(result);
        setCurrentPage(1);
    }
    // Sorting
    const [sort, setSort] = useState("");
    function sortUser(e) {
        const value = e.target.value;
        setSort(value);
        let temp = [...filteredUsers];

        if (value === "Nameasc") {
            temp.sort((a, b) =>
                String(a.customer).localeCompare(String(b.customer))
            );
        }

        else if (value === "namedes") {
            temp.sort((a, b) =>
                String(b.customer).localeCompare(String(a.customer))
            );
        }

        else if (value === "priceasc") {
            temp.sort((a, b) =>
                Number(a.price) - Number(b.price)
            );
        }

        else if (value === "pricedes") {
            temp.sort((a, b) =>
                Number(b.price) - Number(a.price)
            );
        }

        setFilteredUsers(temp);
    }
    //pagination

    // =========================
    // Pagination
    // =========================
    const [currentPage, setCurrentPage] = useState(1);
    const recordPerPage = 1;
    const lastIndex = currentPage * recordPerPage;
    const firstIndex = lastIndex - recordPerPage;
    
    const currentUsers = filteredUsers.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(filteredUsers.length / recordPerPage);

    let pages = [];

    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    //view
    const [viewUser, setViewUser] = useState({
        id: "",
        customer: "",
        product: "",
        price: "",
        date: ""
    });

    function viewData(user) {
        setViewUser(user);
    }

    return (
        <div>
            <button type="button" class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#advance">
                Advanced Search
            </button>

            <div className='collapse mb-3' id="advance">
                <div className='card'>
                    <div className='card-body'>
                        <div className='row'>
                            <div className='col-md-3'>  
                                <label>Customer Name</label>
                                <input type='text' className='form-control' placeholder='Enter Customer Name' value={filters.customer} onChange={(e) => setFilters({ ...filters, customer: e.target.value })} required />
                            </div>
                            <div className='col-md-3'>
                                <label>product</label>
                                <select className='form-select' value={filters.product} onChange={(e) => setFilters({ ...filters, product: e.target.value })} required>
                                    <option value=''>Product</option>
                                    <option>Laptop</option>
                                    <option>Dress</option>
                                    <option>Sports</option>
                                </select>
                            </div>
                            <div className='col-md-3'>
                                <label>Price</label>
                                <input type='number' className='form-control' placeholder="Enter a price" value={filters.price} onChange={(e) => setFilters({ ...filters, price: e.target.value })} required />
                            </div>

                            <div className='col-md-3'>
                                <label>Date</label>
                                <input type='date' className='form-control' value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} required />
                            </div>
                            <div className='col-md-3'>
                                <button className='btn btn-success' onClick={advancedsearch} >Search</button>
                                <button className='btn btn-danger' onClick={reset} >Reset</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className='row'>
                <div className='col-md-3'>
                    <input type="text" placeholder='Enter Customer name' className='form-control' value={search} onChange={searchUser} />
                </div>
                <div className='col-md-3'>
                    <select className='form-select' value={sort} onChange={sortUser}>
                        <option value="">Sort User</option>
                        <option value="Nameasc">Customer Asc</option>
                        <option value="namedes">Customer Des</option>
                        <option value="priceasc">Price Asc</option>
                        <option value="pricedes">Price Des</option>
                    </select>
                </div>
            </div>

            <div className='table-responsive'>
                <table className='table table-bordered table-responsive'>
                    <thead className='table-dark'>
                        <tr>
                            <th>id</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentUsers.map((user, index) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.customer}</td>
                                <td>{user.product}</td>
                                <td>${user.price}</td>
                                <td>{user.date}</td>
                                <td>
                                    <button
                                        type="button" className="btn btn-info me-2" data-bs-toggle="modal" data-bs-target="#viewModal" onClick={() => viewData(user)}>
                                        View
                                    </button>
                                    <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={() => editUser(user)}>Edit</button>
                                    <button className='btn btn-danger' onClick={() => deleteuser(user.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {/* Pagination */}

                <nav aria-label="Page navigation">
                    <ul className="pagination justify-content-end">
                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                            <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
                        </li>

                        {pages.map((page) => (
                            <li key={page} className={`page-item ${currentPage === page ? "active" : ""}`}>
                                <button className="page-link" onClick={() => setCurrentPage(page)}>{page}</button>
                            </li>
                        ))}

                        <li
                            className={`page-item ${currentPage === totalPages || totalPages === 0 ? "disabled" : ""}`}>
                            <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                        </li>

                    </ul>

                </nav>
            </div>


            < div
                className="modal fade"
                id="viewModal"
                tabIndex="-1"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">View User</h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>

                        <div className="modal-body">

                            <p><strong>ID :</strong> {viewUser.id}</p>

                            <p><strong>Customer :</strong> {viewUser.customer}</p>

                            <p><strong>Product :</strong> {viewUser.product}</p>

                            <p><strong>Price :</strong> ₹{viewUser.price}</p>

                            <p><strong>Date :</strong> {viewUser.date}</p>

                        </div>

                        <div className="modal-footer">
                            <button
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Edit user</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className='mb-3'>
                                <label>Customer Name</label>
                                <input type='text' className='form-control' placeholder='Enter Customer Name' value={editForm.customer} onChange={(e) => setEditForm({ ...editForm, customer: e.target.value })} required />
                            </div>
                            <div className='mb-3'>
                                <label>product</label>
                                <select className='form-select' value={editForm.product} onChange={(e) => setEditForm({ ...editForm, product: e.target.value })} required>
                                    <option value=''>Product</option>
                                    <option>Laptop</option>
                                    <option>Dress</option>
                                    <option>Sports</option>
                                </select>
                            </div>
                            <div className='mb-3'>
                                <label>Price</label>
                                <input type='number' className='form-control' placeholder="Enter a price" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} required />
                            </div>

                            <div className='mb-3'>
                                <label>Date</label>
                                <input type='date' className='form-control' placeholder="Enter a price" value={editForm.date} onChange={(e) => setEditForm({ ...editForm, date: e.target.value })} required />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={updateUser}>Update</button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Dashboard