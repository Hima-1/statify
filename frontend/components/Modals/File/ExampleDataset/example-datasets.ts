import type { ExampleFiles } from './types';

const exampleSavFiles = [
    { 
        name: 'accidents', 
        path: '/exampleData/accidents.sav',
        tags: ['business'],
        description: 'Insurance company studying age and gender risk factors for automobile accidents.'
    },
    { 
        name: 'adl', 
        path: '/exampleData/adl.sav',
        tags: ['medical'],
        description: 'Benefits of emotional therapy for stroke patients compared to standard physical therapy.'
    },
    { 
        name: 'advert', 
        path: '/exampleData/advert.sav',
        tags: ['business'],
        description: 'Retailer examining relationship between advertising costs and sales figures.'
    },
    { 
        name: 'bankloan', 
        path: '/exampleData/bankloan.sav',
        tags: ['finance'],
        description: 'Bank efforts to reduce loan defaults with financial and demographic information.'
    },
    { 
        name: 'behavior', 
        path: '/exampleData/behavior.sav',
        tags: ['survey'],
        description: 'Students rating appropriateness of behaviors in various situations.'
    },
    { 
        name: 'car_sales', 
        path: '/exampleData/car_sales.sav',
        tags: ['business'],
        description: 'Sales estimates, list prices, and specifications for various vehicles.'
    },
    { 
        name: 'contacts', 
        path: '/exampleData/contacts.sav',
        tags: ['business'],
        description: 'Contact lists for corporate computer sales representatives.'
    },
    { 
        name: 'customer_dbase', 
        path: '/exampleData/customer_dbase.sav',
        tags: ['business'],
        description: 'Company using data warehouse to make special offers to likely responders.',
        hidden: true
    },
    { 
        name: 'data_penumpang', 
        path: '/exampleData/Data Penumpang.sav',
        tags: ['demographics'],
        description: 'Data penumpang transportasi dengan informasi demografis dan perjalanan.'
    },
    { 
        name: 'data_regresi', 
        path: '/exampleData/Data_Regresi01.sav',
        tags: ['analysis'],
        description: 'Data untuk analisis regresi dengan variabel independen dan dependen.'
    },
    { 
        name: 'demo', 
        path: '/exampleData/demo.sav',
        tags: ['demographics'],
        description: 'Mailing list with demographic information for marketing offers.'
    },
    { 
        name: 'employee_data', 
        path: '/exampleData/employee_data.sav',
        tags: ['business'],
        description: 'Employee data with job satisfaction, gender, and minority classification.'
    },
    { 
        name: 'german_credit', 
        path: '/exampleData/german_credit.sav',
        tags: ['finance'],
        description: 'German credit dataset from University of California, Irvine.',
        hidden: true
    },
    { 
        name: 'indikator_wilayah', 
        path: '/exampleData/Indikator Wilayah.sav',
        tags: ['demographics'],
        description: 'Data indikator statistik wilayah dengan berbagai variabel demografis dan ekonomi.'
    },
    { 
        name: 'salesperformance', 
        path: '/exampleData/salesperformance.sav',
        tags: ['education'],
        description: 'Evaluation of two new sales training courses.'
    },
    { 
        name: 'satisf', 
        path: '/exampleData/satisf.sav',
        tags: ['survey'],
        description: 'Customer satisfaction survey at 4 store locations.'
    },
    { 
        name: 'tcm_kpi', 
        path: '/exampleData/tcm_kpi.sav',
        tags: ['business'],
        description: 'Weekly key performance indicators for business analysis.'
    },
    { 
        name: 'telco', 
        path: '/exampleData/telco.sav',
        tags: ['business'],
        description: 'Telecommunications company efforts to reduce customer churn.',
        hidden: true
    },
    { 
        name: 'telco_extra', 
        path: '/exampleData/telco_extra.sav',
        tags: ['business'],
        description: 'Telecom data with standardized log-transformed customer spending variables.',
        hidden: true
    },
    { 
        name: 'test_scores', 
        path: '/exampleData/test_scores.sav',
        tags: ['education'],
        description: 'Test scores for educational assessment and performance analysis.'
    },
    { 
        name: 'workprog', 
        path: '/exampleData/workprog.sav',
        tags: ['survey'],
        description: 'Government works program for disadvantaged people job placement.'
    },
    { 
        name: 'worldsales', 
        path: '/exampleData/worldsales.sav',
        tags: ['business'],
        description: 'Sales revenue by continent and product for global business analysis.'
    },
];

export const exampleFiles: ExampleFiles = {
    sav: exampleSavFiles,
};