module Api
  module V1
    class ActivitiesController < ApplicationController

      def index
        activities = Activity.all
        activities = activities.where("? = ANY(tags)", params[:tag]) if params[:tag].present?
        render json: serialize_activities(activities)
      end

      def show
        render json: serialize_activity(Activity.find(params[:id]))
      end

      def create
        activity = Activity.new(activity_params)
        if activity.save
          render json: serialize_activity(activity), status: :created
        else
          render json: { errors: activity.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def update
        activity = Activity.find(params[:id])
        if activity.update(activity_params)
          render json: serialize_activity(activity)
        else
          render json: { errors: activity.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        Activity.find(params[:id]).destroy
        head :no_content
      end

      private

      def activity_params
        params.require(:activity).permit(:name, :description, :link, tags: [], images: [])
      end

      def serialize_activity(activity)
        activity.as_json.merge(
          image_urls: activity.images.map { |img| url_for(img) }
        )
      end

      def serialize_activities(activities)
        activities.map { |a| serialize_activity(a) }
      end

    end
  end
end