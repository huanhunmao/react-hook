import React from "react";
import { useEffect } from "react";

function Teach ({courseName}) {
    // 函数组件 执行完即销毁
    // 无论组件 初始化 / 更新 re-render 都会重新执行这个函数 获取最新组件
    const [studentName, setStudentName] = useState('ppx')
    const [teacherName, setTeacherName] = useState('op')

    // if (courseName) {
    //    const [teacherName, setTeacherName] = useState('op')
    // }

    // if (courseName) {
    //     useEffect(() => {
    //     // 模拟学生签到 
    //     localStorage.setItem('name', studentName)
    // })
    // }

    useEffect(() => {
        // 模拟学生签到 
        localStorage.setItem('name', studentName)
    })

    useEffect(() => {
        // 模拟开始上课
        console.log(`${teacherName} 开始上课，学生 ${studentName}`);
    })

    return <>
        课程:{courseName}
        讲师:{teacherName}
        学生:{studentName}
    </>
}

export default Teach