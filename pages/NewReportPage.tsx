import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Issue, IssueStatus, LatLng } from '../types';
import { CHENNAI_CENTER } from '../constants';
import { analyzeIssueImage } from '../services/geminiService';
import { Camera, MapPin, Loader2, Sparkles, AlertCircle, Upload } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

interface NewReportPageProps {
  onAddIssue: (issue: Issue) => void;
}

const LocationMarker: React.FC<{ position: LatLng, setPosition: (l: LatLng) => void }> = ({ position, setPosition }) => {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });
    return position === null ? null : (
        <Marker position={position}></Marker>
    );
};

const NewReportPage: React.FC<NewReportPageProps> = ({ onAddIssue }) => {
  const navigate = useNavigate();
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');
  const [locationName, setLocationName] = useState('');
  const [coordinates, setCoordinates] = useState<LatLng>(CHENNAI_CENTER);
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64 = reader.result as string;
            setImage(base64);
            // Trigger AI analysis automatically
            setAnalyzing(true);
            try {
                // Extract base64 data part only for API
                const base64Data = base64.split(',')[1];
                const analysis = await analyzeIssueImage(base64Data);
                setIssueType(analysis.type);
                setDescription(analysis.description);
            } catch (err) {
                console.error(err);
            } finally {
                setAnalyzing(false);
            }
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      // Calculate deadline (Mock: +7 days)
      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + 7);

      const newIssue: Issue = {
          id: `ISS-${Date.now()}`,
          type: issueType || 'General Issue',
          description: description,
          locationName: locationName || 'Pinned Location',
          coordinates: coordinates,
          status: IssueStatus.NEW,
          imageUrl: image || 'https://picsum.photos/400/300',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          author: 'Me',
          comments: [],
          timeline: [
              { status: 'Submitted', date: new Date().toLocaleString(), description: 'Report submitted via Zero Error City App', active: true }
          ],
          assignedAuthority: "Assigning...", // Mock
          deadline: deadlineDate.toISOString().split('T')[0]
      };
      onAddIssue(newIssue);
      navigate('/dashboard');
  };

  const getUserLocation = () => {
      if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition((pos) => {
              setCoordinates({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          });
      }
  };

  return (
    <div className="h-full flex flex-col items-center p-4 overflow-y-auto pb-24 bg-background">
      
      <div className="w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-primary">Report New Issue</h1>
        
        {/* Step Indicator */}
        <div className="flex justify-between mb-8 relative px-4">
            <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gray-300 -z-10"></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${step >= 1 ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 border border-gray-300'}`}>1</div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${step >= 2 ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 border border-gray-300'}`}>2</div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${step >= 3 ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 border border-gray-300'}`}>3</div>
        </div>

        {step === 1 && (
            <div className="animate-fade-in space-y-6">
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-xl h-64 flex flex-col items-center justify-center bg-white hover:bg-gray-50 cursor-pointer transition-colors relative overflow-hidden shadow-sm group"
                >
                    {image ? (
                        <img src={image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <>
                            <div className="p-4 bg-blue-50 rounded-full mb-3 group-hover:bg-blue-100 transition-colors">
                                <Camera size={32} className="text-primary" />
                            </div>
                            <p className="text-slate-600 text-sm font-medium">Tap to upload evidence</p>
                            <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG</p>
                        </>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                </div>

                {analyzing ? (
                    <div className="flex items-center justify-center p-4 bg-blue-50 border border-blue-100 rounded-lg text-primary text-sm font-medium shadow-sm">
                        <Loader2 className="animate-spin mr-2" /> Analyzing image with AI...
                    </div>
                ) : image && (
                     <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
                        <div className="flex items-center text-primary mb-4 text-xs font-bold uppercase tracking-wide">
                            <Sparkles size={14} className="mr-2 text-accent" /> AI Analysis
                        </div>
                        <div className="mb-4">
                            <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Issue Type</label>
                            <input 
                                type="text" 
                                value={issueType} 
                                onChange={(e) => setIssueType(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-slate-800 font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Description</label>
                            <textarea 
                                value={description} 
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-slate-700 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                rows={3}
                            />
                        </div>
                     </div>
                )}

                <button 
                    disabled={!image || analyzing}
                    onClick={() => setStep(2)}
                    className="w-full bg-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-800 text-white font-bold py-3.5 rounded-lg transition-all shadow-lg shadow-blue-900/20"
                >
                    Next: Location Details
                </button>
            </div>
        )}

        {step === 2 && (
            <div className="animate-fade-in space-y-6">
                <div className="h-64 rounded-xl overflow-hidden border border-gray-200 relative z-0 shadow-sm">
                    <MapContainer center={coordinates} zoom={13} className="h-full w-full">
                        <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
                        <LocationMarker position={coordinates} setPosition={setCoordinates} />
                    </MapContainer>
                    <button 
                        onClick={getUserLocation}
                        className="absolute bottom-4 right-4 bg-white text-primary p-2.5 rounded-full z-[400] shadow-md hover:bg-gray-50 border border-gray-100"
                    >
                        <MapPin size={20} />
                    </button>
                </div>
                
                <div>
                    <label className="text-xs text-gray-500 font-bold uppercase mb-1 block">Location Name / Landmark</label>
                    <input 
                        type="text" 
                        value={locationName} 
                        onChange={(e) => setLocationName(e.target.value)}
                        placeholder="e.g. Opposite Bus Stand, T. Nagar"
                        className="w-full bg-white border border-gray-200 rounded-lg p-3 text-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                    <p className="text-xs text-gray-400 mt-2 flex items-center">
                        <MapPin size={10} className="mr-1" /> Tap on the map to pin exact location.
                    </p>
                </div>

                <div className="flex gap-4">
                     <button onClick={() => setStep(1)} className="flex-1 bg-white border border-gray-300 text-gray-600 font-bold py-3 rounded-lg hover:bg-gray-50 transition-colors">Back</button>
                     <button onClick={() => setStep(3)} className="flex-1 bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20">Next: Review</button>
                </div>
            </div>
        )}

        {step === 3 && (
            <div className="animate-fade-in space-y-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="text-lg font-bold mb-4 flex items-center text-primary border-b border-gray-100 pb-2">
                        <AlertCircle className="mr-2 text-accent"/> Review Report
                    </h2>
                    
                    <div className="flex gap-4 mb-4">
                        <img src={image || ''} className="w-20 h-20 rounded-lg object-cover border border-gray-100" alt="Thumb" />
                        <div>
                            <p className="font-bold text-slate-800 text-lg leading-tight">{issueType}</p>
                            <p className="text-sm text-gray-500 mt-1">{locationName}</p>
                            <p className="text-xs text-gray-400 mt-1">Authority: Automatic Assignment</p>
                        </div>
                    </div>
                    
                    <p className="text-slate-600 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100 italic">"{description}"</p>
                </div>

                <div className="flex gap-4">
                     <button onClick={() => setStep(2)} className="flex-1 bg-white border border-gray-300 text-gray-600 font-bold py-3 rounded-lg hover:bg-gray-50 transition-colors">Back</button>
                     <button onClick={handleSubmit} className="flex-1 bg-success text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors shadow-lg shadow-green-900/20">Submit Report</button>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default NewReportPage;