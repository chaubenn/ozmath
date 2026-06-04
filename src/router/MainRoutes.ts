const MainRoutes = {
  path: '/main',
  meta: {},
  redirect: '/starter',
  component: () => import('@/layouts/full/FullLayout.vue'),
  children: [
    {
      name: 'Starter',
      path: '/starter',
      component: () => import('@/views/StarterPage.vue')
    },
    {
      name: 'MethodsQceProblems',
      path: '/math-methods/qce-problems',
      component: () => import('@/views/methods/QceProblems.vue')
    },
    {
      name: 'MethodsProblemView',
      path: '/math-methods/qce-problems/:id',
      component: () => import('@/views/methods/ProblemView.vue')
    },
    {
      name: 'MethodsExtraProblems',
      path: '/math-methods/extra-problems',
      component: () => import('@/views/methods/MethodsExtraProblems.vue')
    },
    {
      name: 'MethodsExtraProblemView',
      path: '/math-methods/extra-problems/:id',
      component: () => import('@/views/methods/MethodsExtraProblemView.vue')
    },
    {
      name: 'SpecialistQceProblems',
      path: '/specialist-maths/qce-problems',
      component: () => import('@/views/specialist/SpecialistQceProblems.vue')
    },
    {
      name: 'SpecialistProblemView',
      path: '/specialist-maths/qce-problems/:id',
      component: () => import('@/views/specialist/SpecialistProblemView.vue')
    },
    {
      name: 'SpecialistExtraProblems',
      path: '/specialist-maths/extra-problems',
      component: () => import('@/views/specialist/SpecialistExtraProblems.vue')
    },
    {
      name: 'SpecialistExtraProblemView',
      path: '/specialist-maths/extra-problems/:id',
      component: () => import('@/views/specialist/SpecialistExtraProblemView.vue')
    },
    {
      name: 'PracticeTestSetup',
      path: '/practice-test',
      component: () => import('@/views/PracticeTestSetup.vue')
    },
    {
      name: 'TestSummary',
      path: '/test-summary/:id?',
      component: () => import('@/views/TestSummaryView.vue')
    },
    {
      name: 'TestResultsList',
      path: '/test-results',
      component: () => import('@/views/TestResultsListView.vue')
    },
    {
      name: 'TestReview',
      path: '/test-review/:id',
      component: () => import('@/views/TestReviewView.vue')
    }
  ]
};

export default MainRoutes;
