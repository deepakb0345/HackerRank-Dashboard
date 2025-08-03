import React from 'react';
import Navbar from '../components/Navbar';
import SubNavbar from '../components/SubNavbar';
import UploadCard from '../components/UploadCard';

const UploadCSVPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <SubNavbar />
      <UploadCard />
    </div>
  );
};

export default UploadCSVPage;
