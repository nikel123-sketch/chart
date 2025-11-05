import React, { use } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis, } from 'recharts';

const AxiosChart = ({promise}) => {
    const Markesres=use(promise)
    const marksdata=Markesres.data;
    const loping=marksdata.map(one=>{
        const student={
            id:one.id,
            name:one.name,
            math:one.marks.math,
            english:one.marks.english,
            science:one.marks.science,
            bangla:one.marks.bangla

        }
        const ava=(student.math+student.bangla+student.science+student.english)/3;
        student.ava=ava;
        return student;
        
    })
    
       console.log(loping) 

    
        
    return (
        <div>
            <BarChart width={1000} height={500} data={loping}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis dataKey={'ava'}></YAxis>
                <Tooltip></Tooltip>
               
               

                <Bar dataKey={'math'} fill='red'></Bar>

                <Bar dataKey={'bangla'} fill='green'></Bar>

                <Bar dataKey={'english'} fill='blue'></Bar>

                <Bar dataKey={'science'} fill='yellow'></Bar>

            </BarChart>
        </div>
    );
};

export default AxiosChart;