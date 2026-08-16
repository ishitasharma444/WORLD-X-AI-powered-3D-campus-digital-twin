import React from 'react';
import { useCampus } from '../../context/CampusContext';
import { Video, Flame, ArrowUpRight, Car, Activity, Users } from 'lucide-react';

export const CameraFeedsCarousel = () => {
  const { activeCameraFeed, setActiveCameraFeed, incident, parkingState } = useCampus();

  const feeds = [
    {
      id: 'room_304',
      title: 'Room 304 (Fire)',
      img: 'https://images.unsplash.com/photo-1574063413132-355dbfd83e0c?w=300&auto=format&fit=crop&q=80',
      badge: 'CRITICAL',
      badgeColor: 'bg-red-600 text-white animate-pulse',
      icon: Flame
    },
    {
      id: 'staircase_b',
      title: 'Staircase B (Evac Route)',
      img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=300&auto=format&fit=crop&q=80',
      badge: 'ACTIVE ROUTE',
      badgeColor: 'bg-emerald-950 text-emerald-400 border border-emerald-500/40',
      icon: ArrowUpRight
    },
    {
      id: 'parking_a',
      title: `Parking A (${parkingState?.[0]?.occupied || 92}% Full)`,
      img: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=300&auto=format&fit=crop&q=80',
      badge: '92% CAPACITY',
      badgeColor: 'bg-amber-950 text-amber-300 border border-amber-500/40',
      icon: Car
    },
    {
      id: 'main_road',
      title: 'Main Road (Traffic)',
      img: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=300&auto=format&fit=crop&q=80',
      badge: 'MODERATE',
      badgeColor: 'bg-cyan-950 text-cyan-400 border border-cyan-500/40',
      icon: Activity
    },
    {
      id: 'event_ground',
      title: 'Event Ground (Crowd)',
      img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&auto=format&fit=crop&q=80',
      badge: '3,742 PEOPLE',
      badgeColor: 'bg-purple-950 text-purple-300 border border-purple-500/40',
      icon: Users
    }
  ];

  return (
    <div className="absolute bottom-24 left-80 right-96 z-10 font-mono select-none pointer-events-none flex items-center justify-center">
      <div className="pointer-events-auto flex items-center space-x-2 p-2 rounded-2xl glass-panel border border-slate-800 bg-[#0c0f17]/95 shadow-2xl backdrop-blur-md max-w-full overflow-x-auto">
        {feeds.map((feed) => {
          const IconComp = feed.icon;
          const isSel = activeCameraFeed === feed.id;

          return (
            <div
              key={feed.id}
              onClick={() => setActiveCameraFeed(feed.id)}
              className={`relative w-44 h-24 rounded-xl overflow-hidden cursor-pointer border transition-all shrink-0 group ${
                isSel
                  ? 'border-red-500 shadow-hud-red scale-105'
                  : 'border-slate-800 hover:border-slate-600 opacity-80 hover:opacity-100'
              }`}
            >
              {/* SNAPSHOT BACKGROUND IMAGE */}
              <img 
                src={feed.img} 
                alt={feed.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              
              {/* GRADIENT OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* TOP BADGE */}
              <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between">
                <span className="p-1 rounded-md bg-slate-950/80 text-cyan-400">
                  <Video className="w-3 h-3" />
                </span>
                <span className={`px-1.5 py-0.2 rounded text-[8px] font-bold ${feed.badgeColor}`}>
                  {feed.badge}
                </span>
              </div>

              {/* BOTTOM TITLE */}
              <div className="absolute bottom-1.5 left-2 right-2 text-[9.5px] font-bold text-white flex items-center space-x-1 truncate">
                <IconComp className="w-3 h-3 text-red-400 shrink-0" />
                <span className="truncate">{feed.title}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
