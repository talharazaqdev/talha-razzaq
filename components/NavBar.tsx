

    const NavBar = () => {
    
    return(
    <div>
    <nav className="bg-amber-50 px-20 py-5">
    <div className="flex justify-between items-center">
    <div className="text-2xl font-bold">TalhRazzaq</div>
    <div>
    <ul className="flex space-x-4">
    <li><a href="#" className="text-gray-700 hover:text-gray-900">Home</a></li>
    <li><a href="#" className="text-gray-700 hover:text-gray-900">About</a></li>
    <li><a href="#" className="text-gray-700 hover:text-gray-900">Services</a></li>
    <li><a href="#" className="text-gray-700 hover:text-gray-900">Contact</a></li>
    </ul>
    </div>  
    </div>
    </nav>
    </div>
    )

    }

    export default NavBar;