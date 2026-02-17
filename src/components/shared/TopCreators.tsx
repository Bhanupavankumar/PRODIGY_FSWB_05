import { UserCard, Loader } from "@/components/shared";

interface Creator {
  $id: string;
  name: string;
  username?: string;
  imageUrl?: string;
  followers?: number;
}

interface TopCreatorsProps {
  creators?: { documents: Creator[] };
  isLoading: boolean;
  isError: boolean;
  sampleCreators: Creator[];
}

const TopCreators = ({
  creators,
  isLoading,
  isError,
  sampleCreators,
}: TopCreatorsProps) => {
  return (
    <div className="home-creators">
      <h3 className="h3-bold text-light-1 mb-4">Top Creators</h3>

      {/* Sample creators with static data */}
      <ul className="grid 2xl:grid-cols-2 gap-4 mb-6" role="list" aria-label="Featured creators">
        {sampleCreators.map((creator: Creator) => (
          <li key={creator.$id}>
            <div className="bg-dark-4 p-3 rounded-lg">
              <div className="flex items-center gap-3">
                <img
                  src={creator.imageUrl}
                  alt={creator.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="base-medium text-light-1 truncate">
                    {creator.name}
                  </p>
                  <p className="small-medium text-light-3">
                    {((creator.followers ?? 0) / 1000).toFixed(1)}K followers
                  </p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Additional creators from database */}
      {isError ? (
        <div className="text-center py-6">
          <p className="text-light-3 small-medium">Unable to load creators</p>
        </div>
      ) : isLoading && !creators ? (
        <Loader />
      ) : creators?.documents?.length ? (
        <>
          <h3 className="h3-bold text-light-1 mb-4">More Creators</h3>
          <ul
            className="grid 2xl:grid-cols-2 gap-6"
            role="list"
            aria-label="Additional creators"
          >
            {creators.documents
              .filter((creator: Creator) => creator !== null && creator !== undefined)
              .map((creator: Creator) => (
                <li key={creator.$id}>
                  <UserCard user={creator as any} />
                </li>
              ))}
          </ul>
        </>
      ) : null}
    </div>
  );
};

export default TopCreators;
