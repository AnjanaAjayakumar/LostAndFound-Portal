import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ItemList() {
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchItems();
  }, [statusFilter]);

  const fetchItems = async () => {
    try {
      const response = await axios.get(`http://localhost:7000/api/items${statusFilter ? `?status=${statusFilter}` : ''}`);
      setItems(response.data);
    } catch (err) {
      console.error('Error fetching items:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`http://localhost:7000/api/items/${id}`);
        fetchItems();
      } catch (err) {
        console.error('Error deleting item:', err);
      }
    }
  };

  const filteredItems = items.filter(item =>
    item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    new Date(item.dateReported).toLocaleDateString().includes(searchQuery)
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Lost & Found Items</h2>
      <div className="mb-4 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by item name or date..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-2 border rounded"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All</option>
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(item => (
          <div key={item.itemId} className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{item.itemName}</h3>
            <p>{item.description}</p>
            <p><strong>Status:</strong> {item.status}</p>
            <p><strong>Date Reported:</strong> {new Date(item.dateReported).toLocaleDateString()}</p>
            <p><strong>Reported by:</strong> {item.reporterName}</p>
            <p><strong>Contact:</strong> {item.contactInfo}</p>
            <div className="mt-2">
              <Link to={`/edit/${item.itemId}`} className="text-blue-600 hover:underline mr-2">Edit</Link>
              <button onClick={() => handleDelete(item.itemId)} className="text-red-600 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemList;