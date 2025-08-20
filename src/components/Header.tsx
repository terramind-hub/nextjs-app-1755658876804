'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SearchModal from '@/components/SearchModal';
import ProfileDropdown from '@/components/ProfileDropdown';

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-red-600 text-2xl font-bold">
              NETFLIX
            </Link>
            
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-white hover:text-gray-300 transition-colors">
                Home
              </Link>
              <Link href="/search" className="text-white hover:text-gray-300 transition-colors">
                TV Shows
              </Link>
              <Link href="/search" className="text-white hover:text-gray-300 transition-colors">
                Movies
              </Link>
              <Link href="/search" className="text-white hover:text-gray-300 transition-colors">
                New & Popular
              </Link>
              <Link href="/search" className="text-white hover:text-gray-300 transition-colors">
                My List
              </Link>
            </nav>
          </div>

          {/* Search and Profile */}
          <div className="flex items-center space-x-4">
            {/* Desktop Search */}
            <div className="hidden md:flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchOpen(true)}
                className="text-white hover:text-gray-300 p-2"
              >
                <Search className="h-5 w-5" />
              </Button>
            </div>

            {/* Mobile Search */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchOpen(true)}
              className="md:hidden text-white hover:text-gray-300 p-2"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:text-gray-300 p-2"
            >
              <Bell className="h-5 w-5" />
            </Button>

            {/* Profile Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setProfileOpen(!profileOpen)}
                className="text-white hover:text-gray-300 p-2"
              >
                <User className="h-5 w-5" />
              </Button>
              
              <ProfileDropdown 
                isOpen={profileOpen} 
                onClose={() => setProfileOpen(false)} 
              />
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden px-4 pb-4">
          <div className="flex items-center space-x-6 overflow-x-auto">
            <Link href="/" className="text-white hover:text-gray-300 transition-colors whitespace-nowrap">
              Home
            </Link>
            <Link href="/search" className="text-white hover:text-gray-300 transition-colors whitespace-nowrap">
              TV Shows
            </Link>
            <Link href="/search" className="text-white hover:text-gray-300 transition-colors whitespace-nowrap">
              Movies
            </Link>
            <Link href="/search" className="text-white hover:text-gray-300 transition-colors whitespace-nowrap">
              New & Popular
            </Link>
            <Link href="/search" className="text-white hover:text-gray-300 transition-colors whitespace-nowrap">
              My List
            </Link>
          </div>
        </nav>
      </header>

      {/* Search Modal */}
      <SearchModal 
        isOpen={searchOpen} 
        onClose={() => setSearchOpen(false)} 
      />
    </>
  );
}