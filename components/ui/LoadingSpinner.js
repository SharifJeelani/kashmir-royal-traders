export default function LoadingSpinner({ size = 'medium' }) {
  const sizeClasses = {
    small: 'w-5 h-5 border-2',
    medium: 'w-10 h-10 border-3',
    large: 'w-16 h-16 border-4',
  };

  return (
    <div className="flex items-center justify-center p-4">
      <div
        className={`${sizeClasses[size]} border-gold border-t-transparent rounded-full animate-spin`}
        style={{ borderWidth: size === 'small' ? '2px' : size === 'large' ? '4px' : '3px' }}
      />
    </div>
  );
}
