# 🐾 FureverHome: Pet Adoption System (MERN Stack)

FureverHome is a full-stack MERN application that connects pet owners with potential adopters. It provides a streamlined platform where users can list pets for adoption and explore available pets with enhanced search and filtering features.

---

## 🚀 Key Features

- 🐶 Add pets for adoption with detailed information
- 📸 Image upload with preview functionality
- 🐾 Breed selection dropdown for better categorization
- 🔍 Search and filter pets by type, breed, and age
- 📩 Contact information collection for pet owners
- 🧑‍💼 Admin panel to approve/reject pet listings and adoption requests
- 📄 Adoption request system with applicant details
- 🧠 Data consistency maintained between frontend and backend
- 🎨 Improved UI/UX for better usability

---

## 🛠️ Tech Stack

- **Frontend:** React.js  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Styling:** CSS  

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally:

```bash
# Clone the repository
git clone https://github.com/vaishalipant9/Pet-Adoption-System.git

# Navigate into project
cd Pet-Adoption-System

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install

# Create .env file inside server folder and add:
# mongooseURL=your_mongodb_connection_string

# Start backend server
cd ../server
npx nodemon server

# Start frontend (in a new terminal)
cd ../client
npm start

## 🌐 Default Ports
- Frontend: http://localhost:3000  
- Backend: http://localhost:4000  
