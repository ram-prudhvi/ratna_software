import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CourseDetails, InstituteInfo } from '../backend';

export function useGetCourse(courseId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<CourseDetails>({
    queryKey: ['course', courseId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getCourse(courseId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetInstituteInfo() {
  const { actor, isFetching } = useActor();

  return useQuery<InstituteInfo>({
    queryKey: ['instituteInfo'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getInstituteInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; email: string; message: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitContactForm(data.name, data.email, data.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactSubmissions'] });
    },
  });
}
