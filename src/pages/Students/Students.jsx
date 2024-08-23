import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { TextField, List, ListItem, ListItemText } from '@mui/material';
import { getAllStudents } from '../../actions/students';

export default function Students() {
    const allStudents = useSelector(state => state.student.allStudents);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        dispatch(getAllStudents());
    }, [dispatch]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleStudentClick = (student) => {
        navigate(`/students/${student.id}/${student.firstName}-${student.lastName}`);
    };

    const filteredStudents = allStudents.filter((student) =>
        student.id.includes(searchTerm)
    );

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">Students</h1>
            <div className="mb-4">
                <TextField
                    id="search-bar"
                    label="Search by ID"
                    variant="outlined"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    fullWidth
                />
            </div>
            <List>
                {filteredStudents.map((student) => (
                    <ListItem
                        key={student._id}
                        button
                        onClick={() => handleStudentClick(student)}
                        className="hover:bg-gray-100 cursor-pointer"
                    >
                        <ListItemText primary={`${student.firstName} ${student.lastName}`} secondary={student.id} />
                    </ListItem>
                ))}
            </List>
        </div>
    );
}
