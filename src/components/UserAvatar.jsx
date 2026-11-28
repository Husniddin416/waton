import React from 'react';

export default function UserAvatar({ user, size = '32px', className = '' }) {
  const fontSize = `calc(${size} * 0.4)`;
  const initial = ((user && user.name) || 'U').charAt(0).toUpperCase();

  if (user && user.avatarBase64) {
    return (
      <div
        className={`user-avatar-circle ${className}`}
        style={{
          width: size,
          height: size,
          fontSize,
          backgroundImage: `url('${user.avatarBase64}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
    );
  }

  return (
    <div
      className={`user-avatar-circle ${className}`}
      style={{
        width: size,
        height: size,
        fontSize
      }}
    >
      {initial}
    </div>
  );
}
