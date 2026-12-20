// Portfolio content. Region codes: sa = Saudi Arabia, eg = Egypt.
const projectData = [
  {
    "region": "sa",
    "sector": "Residential",
    "title": "Urban residential infrastructure",
    "description": "Independently developed a large-scale integrated security concept, including coverage, network and recording capacity, infrastructure and connectivity alternatives. Submitted for review; not finally approved."
  },
  {
    "region": "sa",
    "sector": "Hospitality",
    "title": "Hospitality development",
    "description": "ELV and guest-room management design, quantity take-off, selection and pricing."
  },
  {
    "region": "sa",
    "sector": "Automotive",
    "title": "Automotive showroom",
    "description": "Complete ELV concept from scratch: CAD layouts, BOQ, equipment and pricing."
  },
  {
    "region": "sa",
    "sector": "Transportation",
    "title": "Multi-site transportation facilities",
    "description": "ELV design from initial drawings, CCTV coverage studies, active network selection and technical submittals approved by the consultant. Commercial discussions ongoing."
  },
  {
    "region": "sa",
    "sector": "Sports",
    "title": "Stadium development",
    "description": "ELV specification review, equipment selection, quantity take-off and costing."
  },
  {
    "region": "sa",
    "sector": "Hospitality",
    "title": "Hotel development",
    "description": "BOQ-based equipment sourcing, quotations and vendor coordination through an agreed order and receipt of goods."
  },
  {
    "region": "sa",
    "sector": "Hospitality",
    "title": "Multiple hotel projects",
    "description": "Compliant equipment selection, design and cost-conscious proposal preparation."
  },
  {
    "region": "sa",
    "sector": "Conference facilities",
    "title": "Conference room layout study",
    "description": "Furniture planning and 3D visualizations for conference facilities."
  },
  {
    "region": "sa",
    "sector": "Retail",
    "title": "Multi-branch retail facilities",
    "description": "Technical and commercial pre-sales for retail facilities across multiple branches."
  },
  {
    "region": "sa",
    "sector": "Entertainment",
    "title": "Cinema facilities",
    "description": "ELV technical and commercial pre-sales across cinema locations."
  },
  {
    "region": "eg",
    "sector": "Hospitality",
    "title": "Hospitality & institutional facilities",
    "description": "Integrated CCTV, fire alarm, access control, sound and networking; CAD and site coordination."
  },
  {
    "region": "eg",
    "sector": "Residential",
    "title": "Residential compound",
    "description": "Access control and intercom across multiple buildings, including proposals, BOQs and installation supervision."
  },
  {
    "region": "eg",
    "sector": "Institutional",
    "title": "Conference audio system",
    "description": "Conference audio system design and installation."
  },
  {
    "region": "eg",
    "sector": "Institutional",
    "title": "Residential fire alarm",
    "description": "Wireless fire alarm deployment for a residential facility."
  }
];

// Technology brands grouped by discipline.
const vendorData = {'Networking':['Cisco','Huawei','Aruba','Ruijie','Fortinet','Ruckus','Ubiquiti UniFi','D-Link','TP-Link','MikroTik','HPE','Dell','HP','Lenovo'],'Security':['Axis','Dahua','Hikvision','Pelco','Uniview','Hanwha Vision','Avigilon','March Networks','Suprema','VIRDI','ZKTeco','ASSA ABLOY','Paradox','BFT','CAME','FAAC'],'Buildings':['Honeywell','Simplex','Bosch','Gent','Legrand','Schneider Electric','ABB','Johnson Controls','Crestron','APC','Eaton'],'Fiber & cabling':['Corning','Belden','CommScope','Datwyler','3M','Rittal','R&M','Excel'],'AV & communications':['Bose','Logitech','DSPPA','Promic','TOA','Samsung','LG','MAXHUB','Panasonic','Yamaha','Grandstream','Yealink','Avaya'],'Specialized systems':['WISI','Intercall','Bodet']};
