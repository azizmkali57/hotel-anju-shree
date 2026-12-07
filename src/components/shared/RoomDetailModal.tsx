import { useEffect } from 'react';
import { X, Check, CalendarCheck } from 'lucide-react';
import type { RoomCategory } from '../../data/hotelData';

interface RoomDetailModalProps {
  room: RoomCategory | null;
  onClose: () => void;
  onBookRoom: (room: RoomCategory) => void;
}

export function RoomDetailModal({
  room,
  onClose,
  onBookRoom,
}: RoomDetailModalProps) {
  useEffect(() => {
    if (!room) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [room, onClose]);

  if (!room) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-xs"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#FFFDF8] border border-[#171717]/15 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute top-4 right-4 z-20 bg-white/90 p-2.5 text-[#171717] transition-colors hover:bg-[#8B1027] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#F7F2E8]">
            <img
              src={room.image.src}
              alt={room.image.alt}
              className="h-64 sm:h-80 md:h-full w-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B1027]">
                <span>Room {room.index}</span>
                <span className="h-[1px] w-5 bg-[#D9A51B]" />
                <span className="text-[#777777]">{room.category}</span>
              </div>

              <h3
                id="room-modal-title"
                className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#171717]"
              >
                {room.name}
              </h3>

              <p className="mt-2 font-editorial text-base italic text-[#8B1027]">
                {room.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#171717]/80">
                {room.description}
              </p>

              <div className="mt-6 border-t border-[#171717]/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-3">
                  Key Comfort Highlights
                </p>
                <ul className="space-y-2.5 text-sm text-[#171717]/85">
                  {room.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#8B1027] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 bg-[#F7F2E8] p-4 text-xs text-[#171717]/75 space-y-1">
                <p>
                  <strong className="font-semibold text-[#171717]">Occupancy:</strong>{' '}
                  {room.occupancyNote}
                </p>
                <p>
                  <strong className="font-semibold text-[#171717]">Tariff:</strong>{' '}
                  {room.tariffNote}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookRoom(room);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#8B1027] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6E0B1E] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4 text-[#D9A51B]" aria-hidden="true" />
                <span>Enquire / Book Room</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-[#171717]/20 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors hover:border-[#171717] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
