import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold">Lost & Found Portal</h1>
        <div>
          <Link to="/" className="text-white mr-4 hover:underline">Home</Link>
          <Link to="/add" className="text-white hover:underline">Report Item</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;