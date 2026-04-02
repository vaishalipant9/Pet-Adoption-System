import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import defaultPetImage from '../../assets/default-pet.jpg'; // fallback image

const PetCards = (props) => {
  const [showJustificationPopup, setShowJustificationPopup] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setShowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);

  console.log("Image URL:", `http://localhost:4000/images/${props.pet.filename}`);
  console.log("Filename from DB:", props.pet.filename);


  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length <= maxLength ? text : text.substring(0, maxLength) + '...';
  };

  const maxLength = 40;

  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`http://localhost:4000/api/approving/${props.pet._id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'Approved' }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) setShowErrorPopup(true);
      else setShowApproved(true);
    } catch (err) {
      setShowErrorPopup(true);
    } finally {
      setIsApproving(false);
    }
  };

  const handleReject = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`http://localhost:4000/api/delete/${props.pet._id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete pet');
      setShowDeletedSuccess(true);
    } catch (err) {
      setShowErrorPopup(true);
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="req-container">
      <div className="pet-view-card">
        <div className="pet-card-pic">
          <img
            src={`http://localhost:4000/images/${props.pet.filename}`}
            alt={props.pet.name}
            onError={(e) => { e.target.src = defaultPetImage; }}
          />
        </div>

        <div className="pet-card-details">
          <h2>{props.pet.name}</h2>
          <p><b>Type:</b> {props.pet.type}</p>
          <p><b>Age:</b> {props.pet.age}</p>
          <p><b>Location:</b> {props.pet.area}</p>
          <p><b>Owner Email:</b> {props.pet.email}</p>
          <p><b>Owner Phone:</b> {props.pet.phone}</p>
          <p>
            <b>Justification:</b>{' '}
            {truncateText(props.pet.justification, maxLength)}
            {props.pet.justification?.length > maxLength && (
              <span onClick={() => setShowJustificationPopup(!showJustificationPopup)} className="read-more-btn">
                Read More
              </span>
            )}
          </p>
          <p>{formatTimeAgo(props.pet.updatedAt)}</p>
        </div>

        <div className="app-rej-btn">
          <button onClick={handleReject} disabled={isDeleting || isApproving}>
            {isDeleting ? 'Deleting...' : props.deleteBtnText}
          </button>
          {props.approveBtn && (
            <button onClick={handleApprove} disabled={isDeleting || isApproving}>
              {isApproving ? 'Approving...' : 'Approve'}
            </button>
          )}
        </div>

        {/* Popups */}
        {showJustificationPopup && (
          <div className="popup">
            <div className="popup-content">
              <h4>Justification:</h4>
              <p>{props.pet.justification}</p>
            </div>
            <button onClick={() => setShowJustificationPopup(false)} className="close-btn">
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

        {showErrorPopup && (
          <div className="popup">
            <div className="popup-content">
              <p>Oops! Connection Error.</p>
            </div>
            <button onClick={() => setShowErrorPopup(false)} className="close-btn">
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

        {showApproved && (
          <div className="popup">
            <div className="popup-content">
              <p>Approval Successful!</p>
              <p>
                Contact at <a href={`mailto:${props.pet.email}`}>{props.pet.email}</a> or{' '}
                <a href={`tel:${props.pet.phone}`}>{props.pet.phone}</a> to arrange transfer.
              </p>
            </div>
            <button onClick={() => setShowApproved(false)} className="close-btn">
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

        {showDeletedSuccess && (
          <div className="popup">
            <div className="popup-content">
              <p>Deleted Successfully from Database.</p>
            </div>
            <button onClick={() => setShowDeletedSuccess(false)} className="close-btn">
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default PetCards;
