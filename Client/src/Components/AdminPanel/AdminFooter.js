// import React from 'react';

// function AdminFooter() {
//   return (
//     <footer className="admin-footer">
//       <p>&copy; {new Date().getFullYear()} Admin Panel. All rights reserved.</p>
//     </footer>
//   );
// }

// export default AdminFooter;



import React from 'react';
import { useNavigate } from 'react-router-dom';

function AdminFooter() {
  const navigate = useNavigate(); 

  
  const goToAdminPanel = () => {
    navigate('/admin'); 
  };

  return (
    <footer className="admin-footer">
      <p>&copy; {new Date().getFullYear()} Admin Panel. All rights reserved.</p>
      
      <button onClick={goToAdminPanel} className="admin-footer-btn">
        Go to Admin Panel
      </button>
    </footer>
  );
}

export default AdminFooter;
