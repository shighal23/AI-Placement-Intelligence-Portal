import { useState } from "react";
import { Link } from "react-router-dom";
import "./Notifications.css";

function Notifications() {

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      icon: "💼",
      title: "New Job Match Found",
      message:
        "A Machine Learning Engineer position matches 92% with your profile.",
      time: "10 minutes ago",
      unread: true,
    },
    {
      id: 2,
      icon: "🤖",
      title: "Interview Completed",
      message:
        "Your AI mock interview has been successfully completed.",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      icon: "📄",
      title: "Resume Analysis Available",
      message:
        "Your latest resume analysis is ready to review.",
      time: "Yesterday",
      unread: false,
    },
    {
      id: 4,
      icon: "👤",
      title: "Complete Your Profile",
      message:
        "Add your skills and education to improve your placement chances.",
      time: "Yesterday",
      unread: false,
    },
  ]);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;


  // Mark single notification as read
  const markAsRead = (id) => {

    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              unread: false,
            }
          : notification
      )
    );
  };


  // Mark all as read
  const markAllAsRead = () => {

    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };


  // Delete notification
  const deleteNotification = (id) => {

    setNotifications((previous) =>
      previous.filter(
        (notification) => notification.id !== id
      )
    );
  };


  // Clear all
  const clearAll = () => {

    setNotifications([]);
  };


  return (
    <div className="notifications-page">

      {/* HEADER */}

      <header className="notifications-header">

        <Link
          to="/dashboard"
          className="back-dashboard"
        >
          ← Back to Dashboard
        </Link>

        <div>
          <p>ACCOUNT CENTER</p>

          <h1>
            Notifications
          </h1>
        </div>

      </header>


      {/* MAIN */}

      <main className="notifications-container">

        {/* TOP CARD */}

        <section className="notification-summary">

          <div className="notification-summary-left">

            <div className="notification-main-icon">
              🔔
            </div>

            <div>

              <h2>
                Your Notifications
              </h2>

              <p>
                Stay updated with your placement activities.
              </p>

            </div>

          </div>


          <div className="unread-count">

            <strong>
              {unreadCount}
            </strong>

            <span>
              Unread
            </span>

          </div>

        </section>


        {/* ACTIONS */}

        <div className="notification-actions">

          <button
            onClick={markAllAsRead}
          >
            ✓ Mark all as read
          </button>

          <button
            onClick={clearAll}
            className="clear-btn"
          >
            Clear all
          </button>

        </div>


        {/* NOTIFICATIONS */}

        <section className="notification-list">

          {notifications.length === 0 ? (

            <div className="empty-notifications">

              <div>
                🔔
              </div>

              <h2>
                You're all caught up!
              </h2>

              <p>
                You don't have any notifications right now.
              </p>

              <Link to="/dashboard">
                Go to Dashboard
              </Link>

            </div>

          ) : (

            notifications.map((notification) => (

              <div
                key={notification.id}
                className={`notification-item ${
                  notification.unread
                    ? "unread"
                    : ""
                }`}
              >

                {/* ICON */}

                <div className="notification-icon">
                  {notification.icon}
                </div>


                {/* CONTENT */}

                <div className="notification-content">

                  <div className="notification-title">

                    <h3>
                      {notification.title}
                    </h3>

                    {notification.unread && (
                      <span className="new-badge">
                        NEW
                      </span>
                    )}

                  </div>

                  <p>
                    {notification.message}
                  </p>

                  <small>
                    {notification.time}
                  </small>

                </div>


                {/* ACTIONS */}

                <div className="notification-item-actions">

                  {notification.unread && (

                    <button
                      onClick={() =>
                        markAsRead(notification.id)
                      }
                      title="Mark as read"
                    >
                      ✓
                    </button>

                  )}

                  <button
                    onClick={() =>
                      deleteNotification(
                        notification.id
                      )
                    }
                    title="Delete"
                  >
                    ✕
                  </button>

                </div>

              </div>

            ))

          )}

        </section>

      </main>

    </div>
  );
}

export default Notifications;