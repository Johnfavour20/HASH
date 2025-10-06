import React from 'react';
import { VerificationResult, VerificationStatus } from '../types';
import { IconCheckCircle } from './icons/IconCheckCircle';
import { IconAlertTriangle } from './icons/IconAlertTriangle';
import { IconClock } from './icons/IconClock';

type StatusStyle = {
  light: string;
  dark: string;
};

type StatusConfig = {
  bgColor: StatusStyle;
  borderColor: StatusStyle;
  textColor: StatusStyle;
  // Fix: Changed type from JSX.Element to React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactNode;
};

const statusConfigMap: Record<VerificationStatus, StatusConfig> = {
  [VerificationStatus.VALID]: {
    bgColor: { light: 'bg-green-100', dark: 'dark:bg-green-900/50' },
    borderColor: { light: 'border-green-400', dark: 'dark:border-green-500' },
    textColor: { light: 'text-green-800', dark: 'dark:text-green-300' },
    icon: <IconCheckCircle className="h-8 w-8 text-green-500" />,
  },
  [VerificationStatus.PENDING]: {
    bgColor: { light: 'bg-yellow-100', dark: 'dark:bg-yellow-900/50' },
    borderColor: { light: 'border-yellow-400', dark: 'dark:border-yellow-500' },
    textColor: { light: 'text-yellow-800', dark: 'dark:text-yellow-300' },
    icon: <IconClock className="h-8 w-8 text-yellow-500" />,
  },
  [VerificationStatus.FAKE]: {
    bgColor: { light: 'bg-red-100', dark: 'dark:bg-red-900/50' },
    borderColor: { light: 'border-red-400', dark: 'dark:border-red-500' },
    textColor: { light: 'text-red-800', dark: 'dark:text-red-300' },
    icon: <IconAlertTriangle className="h-8 w-8 text-red-500" />,
  },
  [VerificationStatus.SUSPICIOUS]: {
    bgColor: { light: 'bg-orange-100', dark: 'dark:bg-orange-900/50' },
    borderColor: { light: 'border-orange-400', dark: 'dark:border-orange-500' },
    textColor: { light: 'text-orange-800', dark: 'dark:text-orange-300' },
    icon: <IconAlertTriangle className="h-8 w-8 text-orange-500" />,
  },
  [VerificationStatus.HIGH_RISK]: {
    bgColor: { light: 'bg-red-100', dark: 'dark:bg-red-900/50' },
    borderColor: { light: 'border-red-400', dark: 'dark:border-red-500' },
    textColor: { light: 'text-red-800', dark: 'dark:text-red-300' },
    icon: <IconAlertTriangle className="h-8 w-8 text-red-500" />,
  },
  [VerificationStatus.KNOWN_SCAM]: {
    bgColor: { light: 'bg-red-100', dark: 'dark:bg-red-900/50' },
    borderColor: { light: 'border-red-400', dark: 'dark:border-red-500' },
    textColor: { light: 'text-red-800', dark: 'dark:text-red-300' },
    icon: <IconAlertTriangle className="h-8 w-8 text-red-500" />,
  },
};

interface ResultCardProps {
  result: VerificationResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const config = statusConfigMap[result.status];
  if (!config) return null;

  const detailItems = [
    { label: 'Sender', value: result.details?.sender },
    { label: 'Receiver', value: result.details?.receiver },
    { label: 'Amount', value: result.details?.amount },
    { label: 'Date', value: result.details?.date },
    { label: 'History', value: result.details?.history },
  ].filter(item => item.value);
  
  const cardClasses = `${config.bgColor.light} ${config.bgColor.dark} ${config.borderColor.light} ${config.borderColor.dark}`;
  const textClasses = `${config.textColor.light} ${config.textColor.dark}`;

  return (
    <div className={`mt-6 p-6 border rounded-lg ${cardClasses} animate-fade-in transition-colors`}>
      <div className="flex items-center mb-4">
        {config.icon}
        <div className="ml-4">
          <h3 className={`text-xl font-bold ${textClasses}`}>{result.status}</h3>
          <p className="text-gray-600 dark:text-gray-400">{result.reason}</p>
        </div>
      </div>
      {detailItems.length > 0 && (
        <div className="border-t border-gray-300 dark:border-gray-700 pt-4 mt-4 space-y-2 transition-colors">
            {detailItems.map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">{item.label}:</span>
                    <span className="text-gray-800 dark:text-gray-200 font-medium text-right">{item.value}</span>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ResultCard;
