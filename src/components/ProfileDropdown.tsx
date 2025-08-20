'use client';

import { useEffect, useRef } from 'react';
import { User, Settings, LogOut, Heart, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWatchlist } from '@/hooks/useWatchlist';

interface ProfileDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileDropdown({ isOpen, onClose }: ProfileDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { watchlist } = useWatchlist();

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOptionClick = (action: string) => {
    // Handle different menu actions
    switch (action) {
      case 'profile':
        console.log('Navigate to profile');
        break;
      case 'watchlist':
        console.log('Navigate to watchlist');
        break;
      case 'continue-watching':
        console.log('Navigate to continue watching');
        break;
      case 'settings':
        console.log('Navigate to settings');
        break;
      case 'logout':
        console.log('Logout user');
        break;
      default:
        break;
    }
    onClose();
  };

  return (
    <div className="absolute top-full right-0 mt-2 z-50">
      <div
        ref={dropdownRef}
        className="bg-black/95 backdrop-blur-sm border border-gray-800 rounded-lg shadow-xl min-w-[240px] py-2"
      >
        {/* User Profile Section */}
        <div className="px-4 py-3 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-white font-medium">John Doe</p>
              <p className="text-gray-400 text-sm">Premium Member</p>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="py-2">
          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-2 text-white hover:bg-gray-800 rounded-none"
            onClick={() => handleOptionClick('profile')}
          >
            <User className="w-4 h-4 mr-3" />
            Manage Profile
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-2 text-white hover:bg-gray-800 rounded-none"
            onClick={() => handleOptionClick('watchlist')}
          >
            <Heart className="w-4 h-4 mr-3" />
            My Watchlist
            {watchlist.length > 0 && (
              <span className="ml-auto bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                {watchlist.length}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-2 text-white hover:bg-gray-800 rounded-none"
            onClick={() => handleOptionClick('continue-watching')}
          >
            <Clock className="w-4 h-4 mr-3" />
            Continue Watching
          </Button>

          <div className="border-t border-gray-800 my-2"></div>

          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-2 text-white hover:bg-gray-800 rounded-none"
            onClick={() => handleOptionClick('settings')}
          >
            <Settings className="w-4 h-4 mr-3" />
            Account Settings
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-2 text-white hover:bg-gray-800 rounded-none"
            onClick={() => handleOptionClick('logout')}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}