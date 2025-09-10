import React from 'react';
import { LineChart,Line,XAxis,YAxis, Tooltip } from 'recharts';


const Chart = () => {
      const studentsData = [
        { id: 1, name: "Student 1", math: 35, physics: 40, chemistry: 38 },
        { id: 2, name: "Student 2", math: 42, physics: 45, chemistry: 39 },
        { id: 3, name: "Student 3", math: 55, physics: 52, chemistry: 50 },
        { id: 4, name: "Student 4", math: 60, physics: 57, chemistry: 62 },
        { id: 5, name: "Student 5", math: 48, physics: 50, chemistry: 44 },
        { id: 6, name: "Student 6", math: 75, physics: 70, chemistry: 72 },
        { id: 7, name: "Student 7", math: 68, physics: 65, chemistry: 70 },
        { id: 8, name: "Student 8", math: 82, physics: 78, chemistry: 80 },
        { id: 9, name: "Student 9", math: 90, physics: 85, chemistry: 88 },
        { id: 10, name: "Student 10", math: 72, physics: 74, chemistry: 70 },
        { id: 11, name: "Student 11", math: 88, physics: 82, chemistry: 85 },
        { id: 12, name: "Student 12", math: 95, physics: 91, chemistry: 93 },
        { id: 13, name: "Student 13", math: 66, physics: 60, chemistry: 65 },
        { id: 14, name: "Student 14", math: 78, physics: 72, chemistry: 76 },
        { id: 15, name: "Student 15", math: 83, physics: 80, chemistry: 79 },
        { id: 16, name: "Student 16", math: 59, physics: 63, chemistry: 55 },
        { id: 17, name: "Student 17", math: 47, physics: 50, chemistry: 45 },
        { id: 18, name: "Student 18", math: 62, physics: 60, chemistry: 61 },
        { id: 19, name: "Student 19", math: 71, physics: 69, chemistry: 70 },
        { id: 20, name: "Student 20", math: 85, physics: 83, chemistry: 86 }
    ];
    return (
        <div>
           <LineChart width={500} height={400} data={studentsData}>
             <XAxis dataKey="name" />
             <YAxis  />
           <Line type="monotone" dataKey="math" stroke="purple" />
           <Line type="monotone" dataKey="chemistry" stroke="red" />
           <Line type="monotone" dataKey="physics" stroke="blue" />
           <Tooltip></Tooltip>

           </LineChart>
        </div>
    );
};

export default Chart;