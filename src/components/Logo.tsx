import React from 'react'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const dimensions = {
    sm: { width: 80, height: 28, fontSize: 16 },
    md: { width: 120, height: 40, fontSize: 24 },
    lg: { width: 160, height: 52, fontSize: 32 }
  }
  
  const { width, height, fontSize } = dimensions[size]
  
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox={`0 0 ${width} ${height}`} 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Open 文字 */}
      <text 
        x="0" 
        y={height * 0.7} 
        fontFamily="Arial, -apple-system, BlinkMacSystemFont, sans-serif" 
        fontSize={fontSize} 
        fontWeight="bold" 
        fill="#2563eb"
      >
        Open
      </text>
      
      {/* M 字母 - Google 五彩配色，渐变多色填充，更有艺术感 */}
      <defs>
        <linearGradient id={`m-gradient-left-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4285f4" />
          <stop offset="50%" stopColor="#5a8ff5" />
          <stop offset="100%" stopColor="#ea4335" />
        </linearGradient>
        <linearGradient id={`m-gradient-right-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbc04" />
          <stop offset="50%" stopColor="#f4a93d" />
          <stop offset="100%" stopColor="#34a853" />
        </linearGradient>
        <linearGradient id={`m-gradient-center-${size}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ea4335" />
          <stop offset="50%" stopColor="#f47c6b" />
          <stop offset="100%" stopColor="#fbbc04" />
        </linearGradient>
      </defs>
      
      <g transform={`translate(${width * 0.57}, ${height * 0.2})`}>
        {/* M 的左边部分 - 蓝到红渐变 */}
        <path 
          d={`M 0 0
              L ${fontSize * 0.125} 0
              L ${fontSize * 0.125} ${fontSize}
              L 0 ${fontSize}
              Z
              M ${fontSize * 0.125} ${fontSize * 0.08} 
              Q ${fontSize * 0.2} 0 ${fontSize * 0.3} ${fontSize * 0.15}
              L ${fontSize * 0.5} ${fontSize * 0.5} 
              Q ${fontSize * 0.55} ${fontSize * 0.55} ${fontSize * 0.625} ${fontSize * 0.45}
              L ${fontSize * 0.45} ${fontSize * 0.25}
              Q ${fontSize * 0.35} ${fontSize * 0.05} ${fontSize * 0.25} ${fontSize * 0.08}
              Z`}
          fill={`url(#m-gradient-left-${size})`}
          rx={fontSize * 0.06}
        />
        
        {/* M 的右边部分 - 黄到绿渐变 */}
        <path 
          d={`M ${fontSize * 0.625} ${fontSize * 0.45}
              Q ${fontSize * 0.67} ${fontSize * 0.55} ${fontSize * 0.75} ${fontSize * 0.5}
              L ${fontSize * 0.875} ${fontSize * 0.25}
              Q ${fontSize * 0.95} ${fontSize * 0.05} ${fontSize * 1.05} ${fontSize * 0.08}
              L ${fontSize * 1.125} ${fontSize * 0.08}
              Q ${fontSize * 1.05} 0 ${fontSize * 0.95} ${fontSize * 0.15}
              L ${fontSize * 0.75} ${fontSize * 0.45}
              Z
              M ${fontSize} 0
              L ${fontSize * 1.125} 0
              L ${fontSize * 1.125} ${fontSize}
              L ${fontSize} ${fontSize}
              Z`}
          fill={`url(#m-gradient-right-${size})`}
          rx={fontSize * 0.06}
        />
        
        {/* 连接点装饰 - 渐变色 */}
        <circle cx={fontSize * 0.5625} cy={fontSize * 0.42} r={fontSize * 0.06} fill={`url(#m-gradient-center-${size})`} opacity="0.9"/>
        <circle cx={fontSize * 0.1875} cy={fontSize * 0.25} r={fontSize * 0.04} fill="#4285f4" opacity="0.7"/>
        <circle cx={fontSize * 0.9375} cy={fontSize * 0.25} r={fontSize * 0.04} fill="#34a853" opacity="0.7"/>
        
        {/* 连接线 - 渐变色 */}
        <path 
          d={`M ${fontSize * 0.1875} ${fontSize * 0.25} 
              Q ${fontSize * 0.35} ${fontSize * 0.3} ${fontSize * 0.5625} ${fontSize * 0.42}`}
          stroke={`url(#m-gradient-left-${size})`}
          strokeWidth="0.8" 
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        />
        <path 
          d={`M ${fontSize * 0.5625} ${fontSize * 0.42}
              Q ${fontSize * 0.75} ${fontSize * 0.3} ${fontSize * 0.9375} ${fontSize * 0.25}`}
          stroke={`url(#m-gradient-right-${size})`}
          strokeWidth="0.8" 
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        />
      </g>
      
      {/* e 文字 - Google 红色，逆时针旋转，与 Me 更有整体感 */}
      <text 
        x={width * 0.84} 
        y={height * 0.7} 
        fontFamily="Arial, -apple-system, BlinkMacSystemFont, sans-serif" 
        fontSize={fontSize} 
        fontWeight="bold" 
        fill="#EA4335"
        transform={`rotate(-15, ${width * 0.84}, ${height * 0.7})`}
      >
        e
      </text>
    </svg>
  )
}

export default Logo
