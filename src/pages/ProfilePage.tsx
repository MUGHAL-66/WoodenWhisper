import React from 'react';
import { useApp } from '../contexts/AppContext';

export function ProfilePage() {
  const { user, orders } = useApp();
  
  return (
    <div className="py-8 bg-[#FEFEFE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif text-[#3A3A3A] mb-4">
          My Profile
        </h1>
        {user ? (
          <div>
            <p className="text-lg text-[#6B6B6B] mb-4">
              Welcome back, {user.name}!
            </p>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-serif text-[#3A3A3A] mb-4">Order History</h2>
              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-[#F5F1EB] rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-[#3A3A3A]">Order #{order.id}</p>
                          <p className="text-[#6B6B6B]">Date: {order.date}</p>
                          <p className="text-[#6B6B6B]">Status: {order.status}</p>
                        </div>
                        <p className="font-semibold text-[#8B4513]">${order.total}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#6B6B6B]">No orders yet</p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-lg text-[#6B6B6B]">
            Please log in to view your profile
          </p>
        )}
      </div>
    </div>
  );
}