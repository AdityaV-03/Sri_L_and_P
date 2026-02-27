import React, { useEffect, useRef, useState } from 'react';
import { Group } from '@visx/group';

const TruckSVG = ({ x, smokePuffs, width, isMobile }: { x: number; smokePuffs: { x: number; y: number; key: number; t: number }[]; width: number; isMobile: boolean }) => {
  const truckWidth = isMobile ? 70 : 120;
  const truckHeight = isMobile ? 85 : 120;
  const roadY = isMobile ? 60 : 90;

  return (
    <svg width={width} height={truckHeight} style={{ overflow: 'visible', display: 'block' }}>
      <rect x={0} y={roadY} width={width} height={isMobile ? 15 : 20} fill="#444" />
      <rect x={0} y={roadY + (isMobile ? 15 : 20)} width={width} height={isMobile ? 8 : 10} fill="#888" />
      <line x1={0} x2={width} y1={roadY + (isMobile ? 7 : 10)} y2={roadY + (isMobile ? 7 : 10)} stroke="#fff" strokeWidth={2} strokeDasharray="24 24" strokeLinecap="round" opacity={0.9} />
      <Group top={isMobile ? 20 : 40} left={x}>
        {/* Truck body */}
        <rect x={0} y={isMobile ? 20 : 30} width={isMobile ? 60 : 90} height={isMobile ? 22 : 30} rx={6} fill="#25D366" stroke="#1a9e4a" strokeWidth={2} />
        {/* Cabin */}
        <rect x={isMobile ? 48 : 70} y={isMobile ? 12 : 20} width={isMobile ? 22 : 30} height={isMobile ? 32 : 40} rx={6} fill="#fff" stroke="#25D366" strokeWidth={2} />
        {/* Window */}
        <rect x={isMobile ? 54 : 80} y={isMobile ? 18 : 28} width={isMobile ? 10 : 14} height={isMobile ? 12 : 16} rx={3} fill="#b3e6c7" />
        {/* Wheels */}
        <circle cx={isMobile ? 14 : 20} cy={isMobile ? 48 : 65} r={isMobile ? 6.5 : 10} fill="#222" stroke="#888" strokeWidth={2} />
        <circle cx={isMobile ? 56 : 80} cy={isMobile ? 48 : 65} r={isMobile ? 6.5 : 10} fill="#222" stroke="#888" strokeWidth={2} />
        {/* Headlight */}
        <ellipse cx={isMobile ? 70 : 100} cy={isMobile ? 28 : 40} rx={3} ry={2} fill="#ffe066" />
        {/* Exhaust */}
        <rect x={6} y={isMobile ? 10 : 18} width={4} height={isMobile ? 12 : 18} rx={2} fill="#888" />
      </Group>
      {/* Smoke (rendered after truck so it appears on top and fades) */}
      {smokePuffs.map((puff) => {
        const age = Date.now() - puff.t;
        const life = 1000; // milliseconds
        const opacity = Math.max(0, 1 - age / life) * 0.35;
        return (
          <ellipse
            key={puff.key}
            cx={puff.x}
            cy={puff.y}
            rx={isMobile ? 5 : 7}
            ry={isMobile ? 3 : 4}
            fill="#bbb"
            opacity={opacity}
            style={{ filter: 'blur(1.5px)' }}
          />
        );
      })}
    </svg>
  );
};


const DashboardTruck: React.FC = () => {
  const [truckX, setTruckX] = useState(40);
  const [smoke, setSmoke] = useState<{ x: number; y: number; key: number; t: number }[]>([]);
  const [width, setWidth] = useState(window.innerWidth);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const smokeKey = useRef(0);
  const lastScroll = useRef(window.scrollY);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setSmoke((prev) =>
        prev
          .map((puff) => ({ ...puff, x: puff.x - 1 }))
          .filter((puff) => (now - puff.t) < 1000 && puff.x > 0)
      );
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Add new smoke puff when truck moves (timestamped so it evaporates)
  useEffect(() => {
    setSmoke((prev) => [
      ...prev,
      { x: truckX + 10, y: 56, key: smokeKey.current++, t: Date.now() },
    ]);
    // eslint-disable-next-line
  }, [truckX]);

  // Responsive width and mobile check
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll event to move truck proportionally
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const now = Date.now();
      const dt = Math.max(now - lastTime.current, 16);
      const ds = currentScroll - lastScroll.current;
      const truckWidth = isMobile ? 70 : 120;
      // Truck moves proportionally to scroll delta and speed
      setTruckX((prev) => {
        let next = prev + (ds * width / (document.body.scrollHeight - window.innerHeight));
        // Clamp so truck stays on road
        if (next < 0) next = 0;
        if (next > width - truckWidth) next = width - truckWidth;
        return next;
      });
      lastScroll.current = currentScroll;
      lastTime.current = now;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [width, isMobile]);

  return (
    <div className="truck-wrapper" style={{ width: '100vw', position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 10 }}>
      <TruckSVG x={truckX} smokePuffs={smoke} width={width} isMobile={isMobile} />
    </div>
  );
};

export default DashboardTruck;
