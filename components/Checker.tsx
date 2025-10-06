import React, { useState, useCallback } from 'react';
import { verifyReceipt, checkWalletOrTx } from '../services/geminiService';
import { VerificationResult } from '../types';
import ResultCard from './ResultCard';

type ActiveTab = 'receipt' | 'wallet';

const Checker: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('receipt');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [walletId, setWalletId] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setReceiptFile(file);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVerifyReceipt = useCallback(async () => {
    if (!receiptFile) return;
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await verifyReceipt(receiptFile);
      setResult(response);
    } catch (err) {
      setError('An error occurred while verifying the receipt. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [receiptFile]);

  const handleCheckWallet = useCallback(async () => {
    if (!walletId.trim()) return;
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await checkWalletOrTx(walletId);
      setResult(response);
    } catch (err) {
      setError('An error occurred while checking the identifier. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [walletId]);
  
  const handleWalletInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setWalletId(event.target.value);
    setResult(null);
    setError(null);
  }

  const tabButtonClasses = (tabName: ActiveTab) =>
    `px-6 py-3 font-semibold rounded-t-lg focus:outline-none transition-colors ${
      activeTab === tabName ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white' : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-gray-700/50'
    }`;

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        <button onClick={() => setActiveTab('receipt')} className={tabButtonClasses('receipt')}>
          Verify Receipt
        </button>
        <button onClick={() => setActiveTab('wallet')} className={tabButtonClasses('wallet')}>
          Check Wallet / TxID
        </button>
      </div>
      <div className="p-6 md:p-8">
        {activeTab === 'receipt' && (
          <div className="space-y-6">
            <div className="w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-500 relative bg-gray-50 dark:bg-gray-700/20 transition-colors">
              {receiptPreview ? (
                <img src={receiptPreview} alt="Receipt preview" className="object-contain h-full w-full" />
              ) : (
                <span>Upload a receipt image</span>
              )}
               <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            </div>
            <button
              onClick={handleVerifyReceipt}
              disabled={!receiptFile || isLoading}
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-blue-800 dark:disabled:bg-blue-900 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              {isLoading ? 'Verifying...' : 'Verify Receipt'}
            </button>
          </div>
        )}
        {activeTab === 'wallet' && (
          <div className="space-y-6">
            <input
              type="text"
              value={walletId}
              onChange={handleWalletInputChange}
              placeholder="Enter Wallet Address or Transaction ID"
              className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
            <button
              onClick={handleCheckWallet}
              disabled={!walletId.trim() || isLoading}
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-blue-800 dark:disabled:bg-blue-900 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              {isLoading ? 'Checking...' : 'Check Identifier'}
            </button>
          </div>
        )}
        {isLoading && (
            <div className="mt-6 flex justify-center items-center space-x-3 text-gray-500 dark:text-gray-400">
                <svg className="animate-spin h-5 w-5 text-gray-800 dark:text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing...</span>
            </div>
        )}
        {error && <div className="mt-6 text-red-500 dark:text-red-400 text-center">{error}</div>}
        {result && !isLoading && <ResultCard result={result} />}
      </div>
    </div>
  );
};

export default Checker;