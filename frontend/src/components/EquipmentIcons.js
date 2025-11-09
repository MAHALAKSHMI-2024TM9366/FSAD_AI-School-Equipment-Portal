import React from 'react';

const EquipmentIcons = ({ category, size = '2x', color = 'primary' }) => {
  const getIconForCategory = (category) => {
    const normalizedCategory = category?.toLowerCase() || '';
    
    const iconMap = {
      // Sports Equipment
      'sports': 'fas fa-football-ball',
      'football': 'fas fa-football-ball',
      'basketball': 'fas fa-basketball-ball',
      'tennis': 'fas fa-table-tennis',
      'swimming': 'fas fa-swimmer',
      'volleyball': 'fas fa-volleyball-ball',
      'badminton': 'fas fa-shuttlecock',
      'cricket': 'fas fa-baseball-ball',
      'hockey': 'fas fa-hockey-puck',
      'soccer': 'fas fa-futbol',
      
      // Laboratory Equipment
      'lab': 'fas fa-flask',
      'laboratory': 'fas fa-flask',
      'chemistry': 'fas fa-atom',
      'biology': 'fas fa-dna',
      'physics': 'fas fa-magnet',
      'microscope': 'fas fa-search-plus',
      'beaker': 'fas fa-flask-vial',
      'test': 'fas fa-vial',
      'experiment': 'fas fa-atom',
      
      // Musical Instruments
      'music': 'fas fa-music',
      'musical': 'fas fa-music',
      'guitar': 'fas fa-guitar',
      'piano': 'fas fa-piano',
      'violin': 'fas fa-violin',
      'drums': 'fas fa-drum',
      'trumpet': 'fas fa-trumpet',
      'flute': 'fas fa-music',
      'keyboard': 'fas fa-piano-keyboard',
      
      // Electronic Equipment
      'electronics': 'fas fa-microchip',
      'electronic': 'fas fa-microchip',
      'computer': 'fas fa-desktop',
      'laptop': 'fas fa-laptop',
      'tablet': 'fas fa-tablet-alt',
      'projector': 'fas fa-video',
      'camera': 'fas fa-camera',
      'speaker': 'fas fa-volume-up',
      'microphone': 'fas fa-microphone',
      'headphone': 'fas fa-headphones',
      'printer': 'fas fa-print',
      'scanner': 'fas fa-scanner',
      
      // Tools and Equipment
      'tools': 'fas fa-tools',
      'tool': 'fas fa-tools',
      'hammer': 'fas fa-hammer',
      'screwdriver': 'fas fa-screwdriver',
      'drill': 'fas fa-drill',
      'saw': 'fas fa-saw',
      'wrench': 'fas fa-wrench',
      'measuring': 'fas fa-ruler',
      'ruler': 'fas fa-ruler',
      'calculator': 'fas fa-calculator',
      
      // Art and Craft
      'art': 'fas fa-palette',
      'craft': 'fas fa-cut',
      'paint': 'fas fa-paint-brush',
      'brush': 'fas fa-paint-brush',
      'pencil': 'fas fa-pencil-alt',
      'marker': 'fas fa-marker',
      'scissors': 'fas fa-cut',
      'glue': 'fas fa-adhesive',
      
      // Furniture and Storage
      'furniture': 'fas fa-chair',
      'chair': 'fas fa-chair',
      'table': 'fas fa-table',
      'desk': 'fas fa-desk',
      'cabinet': 'fas fa-archive',
      'shelf': 'fas fa-th-large',
      'locker': 'fas fa-lock',
      'storage': 'fas fa-box',
      'box': 'fas fa-box',
      
      // Medical Equipment
      'medical': 'fas fa-stethoscope',
      'health': 'fas fa-heartbeat',
      'first': 'fas fa-first-aid',
      'thermometer': 'fas fa-thermometer',
      'stethoscope': 'fas fa-stethoscope',
      'syringe': 'fas fa-syringe',
      
      // Cleaning Equipment
      'cleaning': 'fas fa-broom',
      'broom': 'fas fa-broom',
      'vacuum': 'fas fa-vacuum',
      'mop': 'fas fa-broom',
      'bucket': 'fas fa-bucket',
      
      // Safety Equipment
      'safety': 'fas fa-hard-hat',
      'helmet': 'fas fa-hard-hat',
      'goggles': 'fas fa-glasses',
      'gloves': 'fas fa-hand-paper',
      'vest': 'fas fa-vest',
      'mask': 'fas fa-mask',
      
      // Books and Educational
      'book': 'fas fa-book',
      'books': 'fas fa-books',
      'education': 'fas fa-graduation-cap',
      'textbook': 'fas fa-book-open',
      'reference': 'fas fa-book-reader',
      'dictionary': 'fas fa-spell-check',
      
      // Transportation
      'transport': 'fas fa-bus',
      'vehicle': 'fas fa-car',
      'bus': 'fas fa-bus',
      'bicycle': 'fas fa-bicycle',
      'scooter': 'fas fa-motorcycle',
      
      // Default fallback
      'general': 'fas fa-cube',
      'equipment': 'fas fa-cogs',
      'item': 'fas fa-cube',
      'default': 'fas fa-cube'
    };

    // Try to find a match
    for (const [key, icon] of Object.entries(iconMap)) {
      if (normalizedCategory.includes(key)) {
        return icon;
      }
    }

    // Return default icon if no match found
    return iconMap.default;
  };

  const iconClass = getIconForCategory(category);
  const colorClass = color !== 'primary' ? `text-${color}` : 'text-primary';

  return (
    <i 
      className={`${iconClass} fa-${size} ${colorClass} equipment-icon`}
      title={category}
    />
  );
};

export default EquipmentIcons;
