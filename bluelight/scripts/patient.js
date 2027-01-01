//裝DICOM階層樣式表等資訊的物件

class QRLv {
    constructor(data) {
        if (data.constructor.name == 'DataSet') {
            this.study  = data.string(Tag.StudyInstanceUID);
            this.series = data.string(Tag.SeriesInstanceUID);
            this.sop    = data.string(Tag.SOPInstanceUID);
            this.frames = data.intString(Tag.NumberOfFrames) > 1 ? data.intString(Tag.NumberOfFrames) : null;
        }
    }
}
let ImageManager;

onloadFunction.push2First(
    function () {
        leftLayout   = new LeftLayout();
        ImageManager = new BlueLightImageManager();
    }
);

let Tag = {};
onloadFunction.push2First(
    function () {
        var tags = Object.keys(TAG_DICT);
        for (var tag of tags)
            Tag[TAG_DICT[tag].name] = ('x' + tag.replace('(', '').replace(',', '').replace(')', '')).toLowerCase();
    }
);

let SOPClassUID = {
    // "SegmentationStorage"                                              : "1.2.840.10008.5.1.4.1.1.66.4",
    // "EncapsulatedPDFStorage"                                           : "1.2.840.10008.5.1.4.1.1.104.1",
    "ComputedRadiographyImageStorage"                                     : "1.2.840.10008.5.1.4.1.1.1",
    "DigitalX_RayImageStorage_ForPresentation"                            : "1.2.840.10008.5.1.4.1.1.1.1",
    "DigitalX_RayImageStorage_ForProcessing"                              : "1.2.840.10008.5.1.4.1.1.1.1.1",
    "DigitalMammographyX_RayImageStorage_ForPresentation"                 : "1.2.840.10008.5.1.4.1.1.1.2",
    "DigitalMammographyX_RayImageStorage_ForProcessing"                   : "1.2.840.10008.5.1.4.1.1.1.2.1",
    "DigitalIntra_OralX_RayImageStorage_ForPresentation"                  : "1.2.840.10008.5.1.4.1.1.1.3",
    "DigitalIntra_OralX_RayImageStorage_ForProcessing"                    : "1.2.840.10008.5.1.4.1.1.1.3.1",
    "CTImageStorage"                                                      : "1.2.840.10008.5.1.4.1.1.2",
    "EnhancedCTImageStorage"                                              : "1.2.840.10008.5.1.4.1.1.2.1",
    "LegacyConvertedEnhancedCTImageStorage"                               : "1.2.840.10008.5.1.4.1.1.2.2",
    "UltrasoundMulti_frameImageStorage"                                   : "1.2.840.10008.5.1.4.1.1.3.1",
    "MRImageStorage"                                                      : "1.2.840.10008.5.1.4.1.1.4",
    "EnhancedMRImageStorage"                                              : "1.2.840.10008.5.1.4.1.1.4.1",
    "MRSpectroscopyStorage"                                               : "1.2.840.10008.5.1.4.1.1.4.2",
    "EnhancedMRColorImageStorage"                                         : "1.2.840.10008.5.1.4.1.1.4.3",
    "LegacyConvertedEnhancedMRImageStorage"                               : "1.2.840.10008.5.1.4.1.1.4.4",
    "UltrasoundImageStorage"                                              : "1.2.840.10008.5.1.4.1.1.6.1",
    "EnhancedUSVolumeStorage"                                             : "1.2.840.10008.5.1.4.1.1.6.2",
    "SecondaryCaptureImageStorage"                                        : "1.2.840.10008.5.1.4.1.1.7",
    "Multi_frameSingleBitSecondaryCaptureImageStorage"                    : "1.2.840.10008.5.1.4.1.1.7.1",
    "Multi_frameGrayscaleByteSecondaryCaptureImageStorage"                : "1.2.840.10008.5.1.4.1.1.7.2",
    "Multi_frameGrayscaleWordSecondaryCaptureImageStorage"                : "1.2.840.10008.5.1.4.1.1.7.3",
    "Multi_frameTrueColorSecondaryCaptureImageStorage"                    : "1.2.840.10008.5.1.4.1.1.7.4",
    "_12_leadECGWaveformStorage"                                          : "1.2.840.10008.5.1.4.1.1.9.1.1",
    "GeneralECGWaveformStorage"                                           : "1.2.840.10008.5.1.4.1.1.9.1.2",
    "AmbulatoryECGWaveformStorage"                                        : "1.2.840.10008.5.1.4.1.1.9.1.3",
    "HemodynamicWaveformStorage"                                          : "1.2.840.10008.5.1.4.1.1.9.2.1",
    "CardiacElectrophysiologyWaveformStorage"                             : "1.2.840.10008.5.1.4.1.1.9.3.1",
    "BasicVoiceAudioWaveformStorage"                                      : "1.2.840.10008.5.1.4.1.1.9.4.1",
    "GeneralAudioWaveformStorage"                                         : "1.2.840.10008.5.1.4.1.1.9.4.2",
    "ArterialPulseWaveformStorage"                                        : "1.2.840.10008.5.1.4.1.1.9.5.1",
    "RespiratoryWaveformStorage"                                          : "1.2.840.10008.5.1.4.1.1.9.6.1",
    "GrayscaleSoftcopyPresentationStateStorage"                           : "1.2.840.10008.5.1.4.1.1.11.1",
    "ColorSoftcopyPresentationStateStorage"                               : "1.2.840.10008.5.1.4.1.1.11.2",
    "Pseudo_ColorSoftcopyPresentationStateStorage"                        : "1.2.840.10008.5.1.4.1.1.11.3",
    "BlendingSoftcopyPresentationStateStorage"                            : "1.2.840.10008.5.1.4.1.1.11.4",
    "XA_XRFGrayscaleSoftcopyPresentationStateStorage"                     : "1.2.840.10008.5.1.4.1.1.11.5",
    "X_RayAngiographicImageStorage"                                       : "1.2.840.10008.5.1.4.1.1.12.1",
    "EnhancedXAImageStorage"                                              : "1.2.840.10008.5.1.4.1.1.12.1.1",
    "X_RayRadiofluoroscopicImageStorage"                                  : "1.2.840.10008.5.1.4.1.1.12.2",
    "EnhancedXRFImageStorage"                                             : "1.2.840.10008.5.1.4.1.1.12.2.1",
    "X_Ray3DAngiographicImageStorage"                                     : "1.2.840.10008.5.1.4.1.1.13.1.1",
    "X_Ray3DCraniofacialImageStorage"                                     : "1.2.840.10008.5.1.4.1.1.13.1.2",
    "BreastTomosynthesisImageStorage"                                     : "1.2.840.10008.5.1.4.1.1.13.1.3",
    "IntravascularOpticalCoherenceTomographyImageStorage_ForPresentation" : "1.2.840.10008.5.1.4.1.1.14.1",
    "IntravascularOpticalCoherenceTomographyImageStorage_ForProcessing"   : "1.2.840.10008.5.1.4.1.1.14.2",
    "NuclearMedicineImageStorage"                                         : "1.2.840.10008.5.1.4.1.1.20",
    "RawDataStorage"                                                      : "1.2.840.10008.5.1.4.1.1.66",
    "SpatialRegistrationStorage"                                          : "1.2.840.10008.5.1.4.1.1.66.1",
    "SpatialFiducialsStorage"                                             : "1.2.840.10008.5.1.4.1.1.66.2",
    "DeformableSpatialRegistrationStorage"                                : "1.2.840.10008.5.1.4.1.1.66.3",
    "SegmentationStorage"                                                 : "1.2.840.10008.5.1.4.1.1.66.4",
    "SurfaceSegmentationStorage"                                          : "1.2.840.10008.5.1.4.1.1.66.5",
    "RealWorldValueMappingStorage"                                        : "1.2.840.10008.5.1.4.1.1.67",
    "SurfaceScanMeshStorage"                                              : "1.2.840.10008.5.1.4.1.1.68.1",
    "SurfaceScanPointCloudStorage"                                        : "1.2.840.10008.5.1.4.1.1.68.2",
    "VLEndoscopicImageStorage"                                            : "1.2.840.10008.5.1.4.1.1.77.1.1",
    "VideoEndoscopicImageStorage"                                         : "1.2.840.10008.5.1.4.1.1.77.1.1.1",
    "VLMicroscopicImageStorage"                                           : "1.2.840.10008.5.1.4.1.1.77.1.2",
    "VideoMicroscopicImageStorage"                                        : "1.2.840.10008.5.1.4.1.1.77.1.2.1",
    "VLSlide_CoordinatesMicroscopicImageStorage"                          : "1.2.840.10008.5.1.4.1.1.77.1.3",
    "VLPhotographicImageStorage"                                          : "1.2.840.10008.5.1.4.1.1.77.1.4",
    "VideoPhotographicImageStorage"                                       : "1.2.840.10008.5.1.4.1.1.77.1.4.1",
    "OphthalmicPhotography8BitImageStorage"                               : "1.2.840.10008.5.1.4.1.1.77.1.5.1",
    "OphthalmicPhotography16BitImageStorage"                              : "1.2.840.10008.5.1.4.1.1.77.1.5.2",
    "StereometricRelationshipStorage"                                     : "1.2.840.10008.5.1.4.1.1.77.1.5.3",
    "OphthalmicTomographyImageStorage"                                    : "1.2.840.10008.5.1.4.1.1.77.1.5.4",
    "VLWholeSlideMicroscopyImageStorage"                                  : "1.2.840.10008.5.1.4.1.1.77.1.6",
    "LensometryMeasurementsStorage"                                       : "1.2.840.10008.5.1.4.1.1.78.1",
    "AutorefractionMeasurementsStorage"                                   : "1.2.840.10008.5.1.4.1.1.78.2",
    "KeratometryMeasurementsStorage"                                      : "1.2.840.10008.5.1.4.1.1.78.3",
    "SubjectiveRefractionMeasurementsStorage"                             : "1.2.840.10008.5.1.4.1.1.78.4",
    "VisualAcuityMeasurementsStorage"                                     : "1.2.840.10008.5.1.4.1.1.78.5",
    "SpectaclePrescriptionReportStorage"                                  : "1.2.840.10008.5.1.4.1.1.78.6",
    "OphthalmicAxialMeasurementsStorage"                                  : "1.2.840.10008.5.1.4.1.1.78.7",
    "IntraocularLensCalculationsStorage"                                  : "1.2.840.10008.5.1.4.1.1.78.8",
    "MacularGridThicknessandVolumeReport"                                 : "1.2.840.10008.5.1.4.1.1.79.1",
    "OphthalmicVisualFieldStaticPerimetryMeasurementsStorage"             : "1.2.840.10008.5.1.4.1.1.80.1",
    "OphthalmicThicknessMapStorage"                                       : "1.2.840.10008.5.1.4.1.1.81.1",
    "CornealTopographyMapStorage"                                         : "1.2.840.10008.5.1.4.1.1.82.1",
    "BasicTextSR"                                                         : "1.2.840.10008.5.1.4.1.1.88.11",
    "EnhancedSR"                                                          : "1.2.840.10008.5.1.4.1.1.88.22",
    "ComprehensiveSR"                                                     : "1.2.840.10008.5.1.4.1.1.88.33",
    "Comprehensive3DSR"                                                   : "1.2.840.10008.5.1.4.1.1.88.34",
    "ProcedureLog"                                                        : "1.2.840.10008.5.1.4.1.1.88.40",
    "MammographyCADSR"                                                    : "1.2.840.10008.5.1.4.1.1.88.50",
    "KeyObjectSelection"                                                  : "1.2.840.10008.5.1.4.1.1.88.59",
    "ChestCADSR"                                                          : "1.2.840.10008.5.1.4.1.1.88.65",
    "X_RayRadiationDoseSR"                                                : "1.2.840.10008.5.1.4.1.1.88.67",
    "ColonCADSR"                                                          : "1.2.840.10008.5.1.4.1.1.88.69",
    "ImplantationPlanSRDocumentStorage"                                   : "1.2.840.10008.5.1.4.1.1.88.70",
    "EncapsulatedPDFStorage"                                              : "1.2.840.10008.5.1.4.1.1.104.1",
    "EncapsulatedCDAStorage"                                              : "1.2.840.10008.5.1.4.1.1.104.2",
    "PositronEmissionTomographyImageStorage"                              : "1.2.840.10008.5.1.4.1.1.128",
    "EnhancedPETImageStorage"                                             : "1.2.840.10008.5.1.4.1.1.130",
    "LegacyConvertedEnhancedPETImageStorage"                              : "1.2.840.10008.5.1.4.1.1.128.1",
    "BasicStructuredDisplayStorage"                                       : "1.2.840.10008.5.1.4.1.1.131",
    "RTImageStorage"                                                      : "1.2.840.10008.5.1.4.1.1.481.1",
    "RTDoseStorage"                                                       : "1.2.840.10008.5.1.4.1.1.481.2",
    "RTStructureSetStorage"                                               : "1.2.840.10008.5.1.4.1.1.481.3",
    "RTBeamsTreatmentRecordStorage"                                       : "1.2.840.10008.5.1.4.1.1.481.4",
    "RTPlanStorage"                                                       : "1.2.840.10008.5.1.4.1.1.481.5",
    "RTBrachyTreatmentRecordStorage"                                      : "1.2.840.10008.5.1.4.1.1.481.6",
    "RTTreatmentSummaryRecordStorage"                                     : "1.2.840.10008.5.1.4.1.1.481.7",
    "RTIonPlanStorage"                                                    : "1.2.840.10008.5.1.4.1.1.481.8",
    "RTIonBeamsTreatmentRecordStorage"                                    : "1.2.840.10008.5.1.4.1.1.481.9",
    "RTBeamsDeliveryInstructionStorage"                                   : "1.2.840.10008.5.1.4.34.7",
    "GenericImplantTemplateStorage"                                       : "1.2.840.10008.5.1.4.43.1",
    "ImplantAssemblyTemplateStorage"                                      : "1.2.840.10008.5.1.4.44.1",
    "ImplantTemplateGroupStorage"                                         : "1.2.840.10008.5.1.4.45.1"
};

class BlueLightImageManager {
    constructor() {
        this.Study            = [];
        this.preLoadSops      = [];
        this.StudyMap         = {};
        this.SeriesMap        = {};
        this.SopMap           = {};
        this.NumOfPreLoadSops = 0;
    }

    loadPreLoadSops() {
        var preLoadSeries = splitArrayByElem(this.preLoadSops, "SeriesInstanceUID");
        this.preLoadSops = [];
        var pendingHangingProtocol = null;

        for (var series in preLoadSeries) {
            var preLoadSops = preLoadSeries[series];
            var preLoadSops = SortArrayByElem(preLoadSops, "Index");

            var LoadImgSop = null, HangingProtocol = null;
            for (var sop of preLoadSops) {
                var QRLevel = new QRLv(sop.dataSet);

                if (sop.dataSet.string(Tag.MediaStorageSOPClassUID) == SOPClassUID.EncapsulatedPDFStorage)
                    QRLevel.frames = 1;

                if (!QRLevel.frames && !leftLayout.findSeries(sop.dataSet.string(Tag.SeriesInstanceUID))) {
                    leftLayout.setImg2Left(QRLevel, sop.dataSet.string(Tag.PatientID));
                    if (sop.image.imageDataLoaded == false && sop.image.loadImageData) sop.image.loadImageData();
                    leftLayout.appendCanvasBySeries(sop.dataSet.string(Tag.SeriesInstanceUID), sop.image, sop.image.getPixelData());
                    LoadImgSop = sop.Sop, HangingProtocol = matchHangingProtocols(QRLevel);
                }
                else if (QRLevel.frames && !leftLayout.findSop(sop.dataSet.string(Tag.SOPInstanceUID))) {
                    leftLayout.setImg2Left(QRLevel, sop.dataSet.string(Tag.PatientID));
                    if (sop.image.imageDataLoaded == false && sop.image.loadImageData) sop.image.loadImageData();
                    leftLayout.appendCanvasBySop(sop.dataSet.string(Tag.SOPInstanceUID), sop.image, sop.image.getPixelData());
                    LoadImgSop = sop.Sop, HangingProtocol = matchHangingProtocols(QRLevel);
                }
                leftLayout.refleshMarkWithSeries(sop.dataSet.string(Tag.SeriesInstanceUID));
            }
            if (LoadImgSop) {
                //requestAnimationFrame(() => {
                resetViewport();
                if (HangingProtocol && !pendingHangingProtocol) pendingHangingProtocol = { QRLevel, HangingProtocol };
                else GetViewport().loadImgBySop(LoadImgSop);
                //});
            }
        }
        // 所有Series載入完成才會invokeHangingProtocol，避免被後面的載入覆蓋掉。
        if (pendingHangingProtocol) invokeHangingProtocols(pendingHangingProtocol.QRLevel, pendingHangingProtocol.HangingProtocol);
    }

    find(objs, uid) {
        return objs.find(obj => obj[obj.Instance] == uid);
    }

    findStudy(uid) {
        return this.StudyMap[uid];
    }

    findSeries(uid) {
        return this.SeriesMap[uid];
    }

    findSop(uid) {
        return this.SopMap[uid];
    }

    getSopByQRLevels(QRLevel) {
        for (var study of this.Study) {
            if (QRLevel.study != study.StudyInstanceUID) continue;
            for (var series of study.Series) {
                if (QRLevel.series != series.SeriesInstanceUID) continue;
                for (var sop of series.Sop)
                    if (QRLevel.sop == sop.SOPInstanceUID) return sop;
            }
        }
        //return this.Study[QRLevel.study].Series[QRLevel.series].Sop[QRLevel.sop];
    }

    getNextSopByQRLevelsAndInstanceNumberAndKO(QRLevel, InstanceNumber, invert = false, SeriesDescription) {
        var SopList = this.findSeries(QRLevel.series).Sop;

        SopList = SortArrayByElem(SopList, "InstanceNumber");

        // 包含了KO的判斷
        SopList = SopList.filter(function (S) {
            var containKO = PatientMark.filter(M => S.SOPInstanceUID == M.sop && M.type == "KO" && M.SeriesDescription == SeriesDescription);
            return containKO.length != 0;
        });

        var index = SopList.findIndex((S) => S.InstanceNumber == InstanceNumber);
        if   (invert) index = index <= 0 ?  SopList.length - 1 : index  - 1;
        else          index = index >= SopList.length - 1 ? 0  : index  + 1;
        return SopList[index];
    }

    getNextSopByQRLevelsAndInstanceNumber(QRLevel, InstanceNumber, invert = false) {
        var SopList = this.findSeries(QRLevel.series).Sop; //this.Study[QRLevel.study].Series[QRLevel.series].Sop;

        SopList = SortArrayByElem(SopList, "InstanceNumber");
        var index = SopList.findIndex((S) => S.InstanceNumber == InstanceNumber);
        if (invert == false) {
            if (index >= SopList.length - 1) return SopList[0];
            else return SopList[index + 1];
        } else {
            if (index <= 0) return SopList[SopList.length - 1];
            else return SopList[index - 1];
        }
    }

    pushStudy(imageObj) {
        var obj = this.StudyMap[imageObj.StudyInstanceUID || imageObj.data.string(Tag.StudyInstanceUID)];//this.find(this.Study, imageObj.StudyInstanceUID || imageObj.data.string(Tag.StudyInstanceUID));
        if (obj) {
            return this.pushSeries(imageObj, obj.Series, obj);
        } else {
            var Study = {};
            Study.StudyInstanceUID = imageObj.StudyInstanceUID || imageObj.data.string(Tag.StudyInstanceUID);
            Study.Instance         = "StudyInstanceUID";
            Study.Series           = [];
            this.StudyMap[Study.StudyInstanceUID] = Study;
            this.Study.push(Study);
            return this.pushSeries(imageObj, Study.Series, Study);
        }
    }

    pushSeries(imageObj, series, parent) {
        var obj = this.SeriesMap[imageObj.SeriesInstanceUID || imageObj.data.string(Tag.SeriesInstanceUID)];//this.find(series, imageObj.SeriesInstanceUID || imageObj.data.string(Tag.SeriesInstanceUID));
        if (obj)  return this.pushSop(imageObj, obj.Sop, obj);
        else {
            var Seris = {};
            Seris.SeriesInstanceUID = imageObj.SeriesInstanceUID || imageObj.data.string(Tag.SeriesInstanceUID);
            Seris.Instance          = "SeriesInstanceUID";
            Seris.Sop               = [];
            Seris.parent            = parent;
            series.push(Seris);
            this.SeriesMap[Seris.SeriesInstanceUID] = Seris;
            return this.pushSop(imageObj, Seris.Sop, Seris);
        }
    }

    pushSop(imageObj, sop, parent) {
        var obj = this.SopMap[imageObj.SOPInstanceUID || imageObj.data.string(Tag.SOPInstanceUID)];//this.find(sop, imageObj.SOPInstanceUID || imageObj.data.string(Tag.SOPInstanceUID));
        if (obj)  console.log("repeat");
        else {
            var Sop = {};
            Sop.SOPInstanceUID = imageObj.SOPInstanceUID || imageObj.data.string(Tag.SOPInstanceUID);
            Sop.Instance       = "SOPInstanceUID";
            Sop.Image          = imageObj;
            Sop.InstanceNumber = Sop.Image.InstanceNumber;
            Sop.pdf            = Sop.Image.pdf;
            Sop.sr             = Sop.Image.sr;
            Sop.dataSet        = imageObj.data;
            Sop.parent         = parent;
            sop.push(Sop);
            sop = SortArrayByElem(sop, "InstanceNumber");
            this.SopMap[Sop.SOPInstanceUID] = Sop;

            for (var s = 0; s < sop.length - 1; s++) {
                if (sop[s].InstanceNumber == sop[s + 1].InstanceNumber) {
                    for (var sop_ of sop) {
                        sop_.Image.haveSameInstanceNumber = true;
                    }
                }
            }
            return Sop;
        }
    }
}
