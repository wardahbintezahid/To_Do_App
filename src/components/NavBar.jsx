const NavBar = () => {
    return (
        <nav className='bg-blue-500 py-2 text-white'>
            <div className="container mx-auto">
                <div className='flex justify-around'>
                    <div className="log flex">
                        <span className='font-bold text-xl mx-8'>Taskify</span>
                    </div>
                    <ul className='flex gap-8 mx-9'>
                        <li className='cursor-pointer hover:font-bold transition-all duration-200 '>Your task</li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;