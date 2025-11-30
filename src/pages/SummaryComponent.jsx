import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const SummaryComponent = ({ subTotal, deliveryFee, taxes, grandTotal,cartItems  }) => {
  const summaryRef = useRef();

  const generatePDF = () => {
    const input = summaryRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('summary.pdf');  
    });
  };

  return (
    <div>
      <div ref={summaryRef}>
      <div className="mb-4">
          {cartItems.map((item, index) => (
            <div key={index} className="flex justify-between mb-2">
              <p className='font-medium'>{item.name}</p>
              <p>Qty: {item.qty}</p>
              <p>Price: {item.price}</p>
            </div>
          ))}
        </div>


        <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 p-8'>
          <div className='w-full flex flex-col gap-2 align-center'>
            <div className='flex justify-between'>
              <h3>SubTotal</h3>
              <p className='text-green-400 text-lg'>{subTotal} /-</p>
            </div>
            <div className='flex justify-between'>
              <h3>Delivery fee</h3>
              <p className='text-green-400 text-lg'>{deliveryFee} /-</p>
            </div>
            <div className='flex justify-between'>
              <h3>Taxes</h3>
              <p className='text-green-400 text-lg'>{taxes} /-</p>
            </div>
          </div>
        </div>
        <div className='flex justify-between p-8'>
          <h2>Grand Total</h2>
          <p className='text-green-400 text-lg'>{grandTotal} /-</p>
        </div>
      </div>

      <div className='w-full flex justify-center pt-3'>
        <button
          className="w-[40%] p-4 bg-gray-500 rounded-md text-white transition-all delay-100 hover:bg-gray-400"
          onClick={generatePDF}
        >
          Generate Summary
        </button>
      </div>
    </div>
  );
};

export default SummaryComponent;
