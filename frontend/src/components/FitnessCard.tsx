import React from 'react';
import { FitnessLocation } from '../types';
import '../styles/FitnessCard.css';

interface FitnessCardProps {
  location: FitnessLocation;
  viewMode: 'grid' | 'list';
}

const FitnessCard: React.FC<FitnessCardProps> = ({ location, viewMode }) => {
  const getPriceSymbol = (price: number): string => {
    return '$'.repeat(price);
  };

  const getStars = (rating: number): string => {
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div className={`fitness-card ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
      <div className="card-image-container">
        <img src={location.image} alt={location.name} className="card-image" />
        <div className="card-badge">{location.type}</div>
        <div className="card-rating-badge">
          <span>{location.rating}</span>
          <span className="star-icon">⭐</span>
        </div>
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{location.name}</h3>
          <div className="card-price">{getPriceSymbol(location.priceRange)}</div>
        </div>

        <div className="card-meta">
          <span className="card-distance">📍 {location.distance} mi</span>
          <span className="card-reviews">
            {getStars(location.rating)} ({location.reviewCount} reviews)
          </span>
        </div>

        <p className="card-description">{location.description}</p>

        <div className="card-activities">
          {location.activityType.slice(0, 3).map((activity) => (
            <span key={activity} className="activity-tag">
              {activity}
            </span>
          ))}
          {location.activityType.length > 3 && (
            <span className="activity-tag more">+{location.activityType.length - 3}</span>
          )}
        </div>

        <div className="card-amenities">
          {location.amenities.slice(0, 4).map((amenity) => (
            <span key={amenity} className="amenity-item">
              ✓ {amenity}
            </span>
          ))}
        </div>

        {location.schedule.length > 0 && (
          <div className="card-schedule">
            <div className="schedule-item">
              <span className="schedule-day">{location.schedule[0].day}</span>
              <span className="schedule-time">{location.schedule[0].time}</span>
              <span className="schedule-spots">
                {location.schedule[0].spotsAvailable} spots left
              </span>
            </div>
          </div>
        )}

        <div className="card-actions">
          <button className="btn-secondary">View Details</button>
          <button className="btn-primary">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default FitnessCard;
