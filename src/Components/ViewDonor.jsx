import React from 'react'
import NavBar from './NavBar'
import { useState, useEffect } from 'react'
import axios from 'axios'

const ViewDonor = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.get("https://host-demo-app.onrender.com/api/donors").then(
            (response) => {
                changeData(response.data)
            }
        ).catch()
    }
    useEffect(
        () => {
            fetchData()
        }, []
    )

    return (
        <div>
            <NavBar />
            <h2 className="text-center p-5">Donor Details</h2>
            <table className="table table-hover">
                <thead>
                    <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Age</th>
                        <th scope="col">Gender</th>
                        <th scope="col">Blood Group</th>
                        <th scope="col">Phone Number</th>
                        <th scope="col">City</th>
                        <th scope="col">Weight (kg)</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(
                        (value, index) => {
                            return (
                                <tr>
                                    <th scope="row">{value.donor_name}</th>
                                    <td>{value.age}</td>
                                    <td>{value.gender}</td>
                                    <td>{value.blood_group}</td>
                                    <td>{value.phone}</td>
                                    <td>{value.city}</td>
                                    <td>{value.weight_kg}</td>
                                </tr>
                            )
                        }
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default ViewDonor