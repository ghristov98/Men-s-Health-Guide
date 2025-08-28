// Comprehensive guide content for PDE5 inhibitor non-responsiveness
export const guideContent = {
  overview: {
    id: 'overview',
    title: 'Understanding PDE5 Inhibitor Non-Responsiveness',
    subtitle: 'A comprehensive overview of factors contributing to treatment challenges and evidence-based solutions',
    description: 'Introduction to PDE5i non-responsiveness, prevalence, and key concepts',
    readTime: '12 min read',
    lastUpdated: 'December 2024',
    category: 'Overview',
    content: {
      introduction: {
        title: 'Introduction',
        content: `Phosphodiesterase type 5 inhibitors (PDE5i) are the first-line oral therapy for erectile dysfunction (ED), with proven efficacy in numerous clinical trials. However, a significant subset of patients may experience suboptimal responses or complete non-responsiveness to these medications.

Understanding the multifactorial nature of PDE5i non-responsiveness is crucial for healthcare providers to optimize treatment outcomes and explore appropriate therapeutic alternatives.`
      },
      statistics: {
        title: 'Clinical Overview',
        stats: [
          { value: '30-40%', description: 'Patients with suboptimal response' },
          { value: '15-20%', description: 'Complete non-responders' },
          { value: '70%', description: 'Can be optimized with proper management' }
        ]
      },
      factors: {
        title: 'Primary Contributing Factors',
        categories: [
          {
            title: 'Cardiovascular Factors',
            icon: 'heart',
            items: ['Endothelial dysfunction', 'Atherosclerotic disease', 'Hypertension', 'Diabetes mellitus']
          },
          {
            title: 'Medication Factors',
            icon: 'pills',
            items: ['Inadequate dosing', 'Drug interactions', 'Timing of administration', 'Food interactions']
          },
          {
            title: 'Psychological Factors',
            icon: 'brain',
            items: ['Performance anxiety', 'Depression', 'Relationship issues', 'Stress factors']
          },
          {
            title: 'Physiological Factors',
            icon: 'dna',
            items: ['Hormonal imbalances', 'Neurogenic causes', 'Anatomical abnormalities', 'Age-related changes']
          }
        ]
      }
    }
  },

  factors: {
    id: 'factors',
    title: 'Contributing Factors',
    subtitle: 'Comprehensive analysis of factors that may influence PDE5 inhibitor effectiveness',
    description: 'Detailed examination of cardiovascular, psychological, and physiological contributors',
    readTime: '18 min read',
    lastUpdated: 'December 2024',
    category: 'Analysis',
    content: {
      cardiovascular: {
        title: 'Cardiovascular Factors',
        subsections: [
          {
            title: 'Endothelial Dysfunction',
            content: 'Impaired nitric oxide (NO) bioavailability and endothelial function significantly impact PDE5i efficacy. Conditions affecting endothelial health include diabetes, hypertension, and atherosclerosis.',
            keyPoints: [
              'NO pathway is essential for PDE5i mechanism of action',
              'Endothelial dysfunction reduces cGMP levels',
              'Assessment of endothelial function may guide treatment decisions'
            ]
          },
          {
            title: 'Diabetes Mellitus',
            content: 'Diabetic patients often experience reduced PDE5i response due to multiple mechanisms including neuropathy, vasculopathy, and endothelial dysfunction.',
            keyPoints: [
              'Higher failure rates in diabetic patients',
              'Glycemic control impacts treatment success',
              'May require higher doses or alternative approaches'
            ]
          }
        ]
      },
      psychological: {
        title: 'Psychological Factors',
        subsections: [
          {
            title: 'Performance Anxiety',
            content: 'Anxiety and stress can significantly impact sexual function and may reduce the effectiveness of PDE5 inhibitors through sympathetic nervous system activation.',
            keyPoints: [
              'Creates a cycle of anxiety and dysfunction',
              'May benefit from counseling in addition to medication',
              'Relaxation techniques can improve outcomes'
            ]
          },
          {
            title: 'Depression and Mood Disorders',
            content: 'Depression affects sexual desire and arousal, potentially reducing PDE5i effectiveness. Antidepressant medications may also contribute to sexual dysfunction.',
            keyPoints: [
              'Screen for depression in non-responders',
              'Consider medication effects on sexual function',
              'Integrated mental health approach may be beneficial'
            ]
          }
        ]
      }
    }
  },

  strategies: {
    id: 'strategies',
    title: 'Management Strategies',
    subtitle: 'Evidence-based approaches to optimize PDE5 inhibitor therapy and improve patient outcomes',
    description: 'Systematic approaches to dosing, timing, and combination therapies',
    readTime: '22 min read',
    lastUpdated: 'December 2024',
    category: 'Treatment',
    content: {
      dosing: {
        title: 'Dosing Optimization',
        content: 'Many patients may benefit from dose escalation to the maximum tolerated dose before considering treatment failure.',
        strategies: [
          'Start with maximum tolerated dose for treatment-naive patients',
          'Gradual dose escalation for patients with initial poor response',
          'Consider patient-specific factors (age, comorbidities, medications)',
          'Monitor for side effects and contraindications'
        ]
      },
      timing: {
        title: 'Timing and Administration',
        content: 'Proper timing and administration can significantly impact PDE5i effectiveness.',
        recommendations: [
          'Take on empty stomach when possible (especially sildenafil)',
          'Allow adequate time for onset (30-60 minutes)',
          'Avoid high-fat meals before administration',
          'Consider daily dosing for frequent sexual activity'
        ]
      },
      lifestyle: {
        title: 'Lifestyle Modifications',
        content: 'Addressing modifiable risk factors can improve PDE5i response rates.',
        modifications: [
          'Cardiovascular risk factor modification',
          'Weight management and exercise',
          'Smoking cessation',
          'Alcohol moderation',
          'Stress management techniques'
        ]
      }
    }
  },

  optimization: {
    id: 'optimization',
    title: 'Treatment Optimization',
    subtitle: 'Advanced strategies for enhancing PDE5 inhibitor effectiveness',
    description: 'Comprehensive approaches to maximize treatment success rates',
    readTime: '16 min read',
    lastUpdated: 'December 2024',
    category: 'Optimization',
    content: {
      assessment: {
        title: 'Patient Assessment',
        content: 'Thorough evaluation is essential for optimizing treatment outcomes.',
        components: [
          'Complete medical and sexual history',
          'Physical examination including cardiovascular assessment',
          'Laboratory evaluation (testosterone, glucose, lipids)',
          'Medication review for potential interactions',
          'Psychological assessment when indicated'
        ]
      },
      switching: {
        title: 'PDE5i Switching',
        content: 'Patients who fail to respond to one PDE5i may respond to another due to pharmacokinetic differences.',
        considerations: [
          'Different onset and duration profiles',
          'Varying food interaction patterns',
          'Individual patient preferences',
          'Cost and insurance considerations'
        ]
      }
    }
  },

  interventions: {
    id: 'interventions',
    title: 'Advanced Interventions',
    subtitle: 'Alternative and adjunctive therapies for PDE5 inhibitor non-responders',
    description: 'Specialized treatments and combination approaches',
    readTime: '20 min read',
    lastUpdated: 'December 2024',
    category: 'Interventions',
    content: {
      combination: {
        title: 'Combination Therapies',
        content: 'Combining PDE5i with other treatments may improve outcomes in non-responders.',
        options: [
          'PDE5i + testosterone replacement (in hypogonadal men)',
          'PDE5i + vacuum erection devices',
          'PDE5i + intracavernosal injections',
          'PDE5i + psychosexual counseling'
        ]
      },
      injections: {
        title: 'Intracavernosal Injections',
        content: 'Highly effective second-line therapy for PDE5i non-responders.',
        medications: [
          'Alprostadil (prostaglandin E1)',
          'Trimix (alprostadil, phentolamine, papaverine)',
          'Bimix combinations',
          'Patient training and safety considerations'
        ]
      }
    }
  },

  alternatives: {
    id: 'alternatives',
    title: 'Alternative Treatments',
    subtitle: 'Non-PDE5i therapeutic options for erectile dysfunction',
    description: 'Comprehensive review of alternative treatment modalities',
    readTime: '15 min read',
    lastUpdated: 'December 2024',
    category: 'Alternatives',
    content: {
      devices: {
        title: 'Mechanical Devices',
        content: 'Non-pharmacological options for erectile dysfunction management.',
        types: [
          'Vacuum erection devices (VED)',
          'Penile constriction rings',
          'Combination VED/ring systems',
          'Patient education and proper use'
        ]
      },
      surgical: {
        title: 'Surgical Options',
        content: 'Definitive treatments for patients with treatment-refractory ED.',
        procedures: [
          'Penile prostheses (inflatable and malleable)',
          'Vascular surgery (selected cases)',
          'Patient selection criteria',
          'Counseling and expectations'
        ]
      }
    }
  }
};

export function searchGuideContent(query: string) {
  const results: Array<{
    id: string;
    title: string;
    section: string;
    content: string;
    relevance: number;
  }> = [];

  const searchTerms = query.toLowerCase().split(' ');

  Object.entries(guideContent).forEach(([sectionId, section]) => {
    // Search in title and description
    const titleMatch = searchTerms.some(term => 
      section.title.toLowerCase().includes(term) ||
      section.description.toLowerCase().includes(term)
    );

    if (titleMatch) {
      results.push({
        id: `${sectionId}-main`,
        title: section.title,
        section: section.category,
        content: section.description,
        relevance: 0.9
      });
    }

    // Search in content
    if (section.content && typeof section.content === 'object') {
      Object.entries(section.content).forEach(([contentKey, contentValue]) => {
        if (typeof contentValue === 'object' && 'title' in contentValue) {
          const content = contentValue as any;
          const contentText = JSON.stringify(content).toLowerCase();
          
          const matchCount = searchTerms.reduce((count, term) => {
            return count + (contentText.match(new RegExp(term, 'g')) || []).length;
          }, 0);

          if (matchCount > 0) {
            results.push({
              id: `${sectionId}-${contentKey}`,
              title: content.title || contentKey,
              section: section.category,
              content: typeof content.content === 'string' 
                ? content.content.substring(0, 200) + '...'
                : `Found in: ${section.title}`,
              relevance: Math.min(matchCount / searchTerms.length, 1)
            });
          }
        }
      });
    }
  });

  return results
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 10);
}

export function getContentById(contentId: string) {
  const [sectionId, subsectionId] = contentId.split('-');
  const section = guideContent[sectionId as keyof typeof guideContent];
  
  if (!section) return null;
  
  if (subsectionId === 'main') {
    return section;
  }
  
  if (section.content && typeof section.content === 'object') {
    const subsection = (section.content as any)[subsectionId];
    if (subsection) {
      return {
        ...subsection,
        parentSection: section.title,
        category: section.category
      };
    }
  }
  
  return null;
}
