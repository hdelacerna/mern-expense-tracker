import React from 'react'
import { LuTrendingUpDown } from "react-icons/lu"

const AuthLayout = ({ children }) => {
    return (
        <div className='flex'>
            <div className='w-screen h-screen flex items-center justify-center md:w-[60vw] px-12 pt-8 pb-12'>
                {children}
            </div>
            <div className='hidden md:block w-[50vw] h-screen bg-violet-50 bg-auto-bg-img bg-cover bg-no-repeat bg-center overflow-hidden p-7 relative'>
                <div className='w-52 h-52 rounded-[100px] bg-purple-600 absolute -top-20 -left-10' />
                <div className='w-80 h-80 rounded-[200px] border-[20px] border-fuchsia-600 absolute top-[30%] -right-20' />
                <div className='w-100 h-100 rounded-[200px] bg-violet-500 absolute -bottom-20 -left-10' />
                <div className='flex flex-col'>
                    <h3 className='text-2xl font-medium text-black z-10 '>Expense Tracker</h3>
                    <div className='w-full grid grid-cols-1 gap-6 mt-10 z-20'>
                        <StatsInfoCard
                            icon={<LuTrendingUpDown />}
                            label="Track Your Income & Expenses"
                            value="430,000"
                            color="bg-primary"
                        />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AuthLayout

const StatsInfoCard = ({ icon, label, value, color }) => {
    return <div className='flex gap-6 bg-white p-4 rounded-xl shadow-md shadow-purple-400/10 border border-gray-200/50 z-10'>
        <div className={`w-12 h-12 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}>
            {icon}
        </div>
        <div>
            <h6 className='text-xs text-gray-500 mb-1'>{label}</h6>
            <span className='text-[20px]'>{value}</span>
        </div>
    </div>

}